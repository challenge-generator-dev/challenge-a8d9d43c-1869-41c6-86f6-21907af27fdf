import { Module } from '@nestjs/common';

import { CrudVerificationService } from './application/services/crud-verification.service';
import { NoSqlProductService } from './application/services/nosql-product.service';
import { SqlProductService } from './application/services/sql-product.service';
import { PRODUCT_NOSQL_STORE, type ProductNoSqlStore } from './domain/ports/product-nosql.store';
import { PRODUCT_SQL_STORE, type ProductSqlStore } from './domain/ports/product-sql.store';
import { DynamoDbClient } from './infrastructure/nosql/dynamodb.client';
import { MongoDbClient } from './infrastructure/nosql/mongodb.client';
import { NoSqlProductRepository } from './infrastructure/nosql/nosql-product.repository';
import { SchemaProvisioner } from './infrastructure/schema/schema-provisioner';
import { SqlProductRepository } from './infrastructure/sql/sql-product.repository';
import { SqlClient } from './infrastructure/sql/sql.client';
import {
  NOSQL_PRODUCT_SERVICE_REGISTRY,
  NOSQL_PRODUCT_TARGET_IDS,
  ProductsController,
  SQL_PRODUCT_SERVICE_REGISTRY,
  SQL_PRODUCT_TARGET_IDS,
  type ProductServiceRegistry,
  type TargetProductService,
} from './presentation/http/products.controller';
import { VerificationController } from './presentation/http/verification.controller';

function createServiceRegistry(
  targetIds: readonly string[],
  factory: (targetId: string) => TargetProductService,
): ProductServiceRegistry {
  const registry: Record<string, TargetProductService> = {};

  for (const targetId of targetIds) {
    registry[targetId] = factory(targetId);
  }

  return registry;
}

function readTargetFromEnvironment(name: string, fallback: string): string {
  const configured = process.env[name]?.trim();
  return configured && configured.length > 0 ? configured : fallback;
}

@Module({
  controllers: [ProductsController, VerificationController],
  providers: [
    SqlClient,
    DynamoDbClient,
    {
      provide: MongoDbClient,
      useFactory: (): MongoDbClient => new MongoDbClient(),
    },
    {
      provide: SchemaProvisioner,
      useFactory: (
        sqlClient: SqlClient,
        dynamoDbClient: DynamoDbClient,
        mongoDbClient: MongoDbClient,
      ): SchemaProvisioner =>
        new SchemaProvisioner(sqlClient, dynamoDbClient, mongoDbClient),
      inject: [SqlClient, DynamoDbClient, MongoDbClient],
    },
    {
      provide: SqlProductRepository,
      useFactory: (sqlClient: SqlClient): SqlProductRepository =>
        new SqlProductRepository(sqlClient),
      inject: [SqlClient],
    },
    {
      provide: NoSqlProductRepository,
      useFactory: (
        dynamoDbClient: DynamoDbClient,
        mongoDbClient: MongoDbClient,
      ): NoSqlProductRepository =>
        new NoSqlProductRepository(dynamoDbClient, mongoDbClient),
      inject: [DynamoDbClient, MongoDbClient],
    },
    {
      provide: PRODUCT_SQL_STORE,
      useExisting: SqlProductRepository,
    },
    {
      provide: PRODUCT_NOSQL_STORE,
      useExisting: NoSqlProductRepository,
    },
    {
      provide: SQL_PRODUCT_SERVICE_REGISTRY,
      useFactory: (store: ProductSqlStore): ProductServiceRegistry =>
        createServiceRegistry(
          SQL_PRODUCT_TARGET_IDS,
          (targetId) => new SqlProductService(store, targetId),
        ),
      inject: [PRODUCT_SQL_STORE],
    },
    {
      provide: NOSQL_PRODUCT_SERVICE_REGISTRY,
      useFactory: (store: ProductNoSqlStore): ProductServiceRegistry =>
        createServiceRegistry(
          NOSQL_PRODUCT_TARGET_IDS,
          (targetId) => new NoSqlProductService(store, targetId),
        ),
      inject: [PRODUCT_NOSQL_STORE],
    },
    {
      provide: SqlProductService,
      useFactory: (store: ProductSqlStore): SqlProductService =>
        new SqlProductService(
          store,
          readTargetFromEnvironment('SQL_PRODUCT_TARGET_ID', 'mysql'),
        ),
      inject: [PRODUCT_SQL_STORE],
    },
    {
      provide: NoSqlProductService,
      useFactory: (store: ProductNoSqlStore): NoSqlProductService =>
        new NoSqlProductService(
          store,
          readTargetFromEnvironment('NOSQL_PRODUCT_TARGET_ID', 'dynamodb'),
        ),
      inject: [PRODUCT_NOSQL_STORE],
    },
    {
      provide: CrudVerificationService,
      useFactory: (
        sqlStore: ProductSqlStore,
        noSqlStore: ProductNoSqlStore,
      ): CrudVerificationService => new CrudVerificationService(sqlStore, noSqlStore),
      inject: [PRODUCT_SQL_STORE, PRODUCT_NOSQL_STORE],
    },
  ],
  exports: [
    PRODUCT_SQL_STORE,
    PRODUCT_NOSQL_STORE,
    SqlProductService,
    NoSqlProductService,
    CrudVerificationService,
    SchemaProvisioner,
  ],
})
export class AppModule {}

/*
 * El aprovisionamiento no se ejecuta durante el bootstrap. Los recursos
 * locales los prepara infra-local y SchemaProvisioner queda disponible para
 * los flujos bajo demanda, de modo que una base apagada no impida que la API
 * termine de arrancar y quede escuchando peticiones.
 */