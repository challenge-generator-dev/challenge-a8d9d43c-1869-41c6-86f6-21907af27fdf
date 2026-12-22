// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import {
  DatabaseTarget,
  SchemaPlan,
  SqlDialect,
} from '../../domain/models/database.model';
import { SqlClient } from '../sql/sql.client';
import { DynamoDbClient } from '../nosql/dynamodb.client';
import { MongoDbClient } from '../nosql/mongodb.client';

type SchemaPlanResult<T> = T & SchemaPlan;

type ClientMethod = (...args: unknown[]) => unknown;

interface BoundClientMethod {
  readonly name: string;
  readonly invoke: ClientMethod;
}

export interface SqlSchemaDefinition {
  readonly engine: SqlDialect;
  readonly resourceKind: 'table';
  readonly resourceName: string;
  readonly statements: readonly string[];
  readonly ddl: string;
}

export interface DynamoDbTableDefinition {
  readonly TableName: string;
  readonly KeySchema: readonly {
    readonly AttributeName: 'id';
    readonly KeyType: 'HASH';
  }[];
  readonly AttributeDefinitions: readonly {
    readonly AttributeName: 'id';
    readonly AttributeType: 'S';
  }[];
  readonly BillingMode: 'PAY_PER_REQUEST';
}

export interface DynamoDbSchemaDefinition extends DynamoDbTableDefinition {
  readonly engine: 'dynamodb';
  readonly resourceKind: 'table';
  readonly resourceName: string;
  readonly tableName: string;
  readonly keyAttribute: 'id';
  readonly partitionKey: {
    readonly name: 'id';
    readonly type: 'S';
  };
  readonly keySchema: DynamoDbTableDefinition['KeySchema'];
  readonly attributeDefinitions: DynamoDbTableDefinition['AttributeDefinitions'];
}

export interface MongoIndexDefinition {
  readonly name: string;
  readonly keys: Readonly<Record<string, 1>>;
  readonly options: {
    readonly name: string;
    readonly unique: true;
  };
}

export interface MongoDbSchemaDefinition {
  readonly engine: 'mongodb';
  readonly resourceKind: 'collection';
  readonly resourceName: string;
  readonly collectionName: string;
  readonly idAttribute: 'id';
  readonly indexes: readonly MongoIndexDefinition[];
  readonly validator: {
    readonly $jsonSchema: {
      readonly bsonType: 'object';
      readonly required: readonly string[];
      readonly properties: Readonly<
        Record<string, { readonly bsonType: string | readonly string[] }>
      >;
    };
  };
}

export type NoSqlSchemaDefinition =
  | DynamoDbSchemaDefinition
  | MongoDbSchemaDefinition;

@Injectable()
export class SchemaProvisioner {
  private readonly provisionedResources = new Set<string>();

  constructor(
    private readonly sqlClient: SqlClient,
    private readonly dynamoDbClient: DynamoDbClient,
    private readonly mongoDbClient: MongoDbClient,
  ) {}

  async provision(target: DatabaseTarget): Promise<void> {
    throw new Error('TODO(reto): provision');
  }

  sqlDefinition(
    target: DatabaseTarget,
  ): SchemaPlanResult<SqlSchemaDefinition> {
    throw new Error('TODO(reto): sqlDefinition');
  }

  noSqlDefinition(
    target: DatabaseTarget,
  ): SchemaPlanResult<NoSqlSchemaDefinition> {
    throw new Error('TODO(reto): noSqlDefinition');
  }

  private sqlStatementFor(
    dialect: SqlDialect,
    resourceName: string,
  ): string {
    throw new Error('TODO(reto): sqlStatementFor');
  }

  private async executeSqlPlan(
    dialect: SqlDialect,
    statements: readonly string[],
  ): Promise<void> {
    throw new Error('TODO(reto): executeSqlPlan');
  }

  private async invokeSqlStatement(
    method: BoundClientMethod,
    dialect: SqlDialect,
    statement: string,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeSqlStatement');
  }

  private async resolveSqlConnectionMethod(
    client: object,
    dialect: SqlDialect,
  ): Promise<BoundClientMethod | undefined> {
    const provider = this.findMethod(client, [
      'getConnection',
      'connectionFor',
      'getPool',
    ]);

    if (!provider) {
      return undefined;
    }

    const connection = await provider.invoke(dialect);

    if (!this.isObject(connection)) {
      return undefined;
    }

    return this.findMethod(connection, ['execute', 'query', 'run']);
  }

  private async provisionDynamoDb(
    plan: DynamoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): provisionDynamoDb');
  }

  private async dynamoTableExists(
    client: object,
    tableName: string,
  ): Promise<boolean> {
    const existsMethod = this.findMethod(client, [
      'tableExists',
      'hasTable',
    ]);

    if (existsMethod) {
      return this.readExistsResult(await existsMethod.invoke(tableName));
    }

    const describeMethod = this.findMethod(client, ['describeTable']);

    if (!describeMethod) {
      return false;
    }

    try {
      const result =
        describeMethod.invoke.length >= 2
          ? await describeMethod.invoke(tableName, { TableName: tableName })
          : await describeMethod.invoke(tableName);

      if (this.isRecord(result)) {
        return result.Table !== undefined || result.exists === true;
      }

      return result === true;
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return false;
      }
      throw error;
    }
  }

  private async invokeDynamoDefinition(
    method: BoundClientMethod,
    plan: DynamoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeDynamoDefinition');
  }

  private async provisionMongoDb(
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): provisionMongoDb');
  }

  private async mongoCollectionExists(
    client: object,
    collectionName: string,
  ): Promise<boolean> {
    const existsMethod = this.findMethod(client, [
      'collectionExists',
      'hasCollection',
    ]);

    if (!existsMethod) {
      return false;
    }

    return this.readExistsResult(await existsMethod.invoke(collectionName));
  }

  private async invokeMongoCollectionDefinition(
    method: BoundClientMethod,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeMongoCollectionDefinition');
  }

  private async invokeMongoCreateCollection(
    method: BoundClientMethod,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeMongoCreateCollection');
  }

  private async ensureMongoIndexes(
    client: object,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    const bulkMethod = this.findMethod(client, ['createIndexes']);

    if (bulkMethod) {
      if (bulkMethod.invoke.length === 1) {
        await bulkMethod.invoke(plan.indexes);
      } else {
        await bulkMethod.invoke(plan.collectionName, plan.indexes);
      }
      return;
    }

    const createIndexMethod = this.findMethod(client, ['createIndex']);

    if (!createIndexMethod) {
      return;
    }

    for (const index of plan.indexes) {
      try {
        if (createIndexMethod.invoke.length >= 3) {
          await createIndexMethod.invoke(
            plan.collectionName,
            index.keys,
            index.options,
          );
        } else if (createIndexMethod.invoke.length === 2) {
          await createIndexMethod.invoke(plan.collectionName, index);
        } else if (createIndexMethod.invoke.length === 1) {
          await createIndexMethod.invoke(index);
        } else {
          await createIndexMethod.invoke(
            plan.collectionName,
            index.keys,
            index.options,
          );
        }
      } catch (error) {
        if (!this.isAlreadyExistsError(error)) {
          throw error;
        }
      }
    }
  }

  private async resolveMongoCollection(
    client: object,
    collectionName: string,
  ): Promise<object | undefined> {
    const provider = this.findMethod(client, ['getCollection', 'collection']);

    if (!provider) {
      return undefined;
    }

    const collection = await provider.invoke(collectionName);
    return this.isObject(collection) ? collection : undefined;
  }

  private async ensureIndexesOnCollection(
    collection: object,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    const createIndexMethod = this.findMethod(collection, ['createI