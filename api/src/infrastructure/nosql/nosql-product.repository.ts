// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
} from '@aws-sdk/lib-dynamodb';
import { NoSqlEngine } from '../../domain/models/database.model';
import { Product, ProductInput } from '../../domain/models/product.model';
import { ProductNoSqlStore } from '../../domain/ports/product-nosql.store';
import { DynamoDbClient } from './dynamodb.client';
import { MongoDbClient } from './mongodb.client';

interface DynamoDbClientPort {
  send(targetId: string, command: unknown): Promise<unknown>;
}

interface MongoDbClientPort {
  getDatabase(targetId: string): Promise<MongoDatabasePort>;
}

interface MongoDatabasePort {
  collection(name: string): unknown;
}

interface MongoCollectionPort {
  insertOne(document: Record<string, unknown>): Promise<unknown>;
  findOne(filter: Record<string, unknown>): Promise<unknown>;
  updateOne?(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
  ): Promise<unknown>;
  replaceOne?(
    filter: Record<string, unknown>,
    replacement: Record<string, unknown>,
  ): Promise<unknown>;
  findOneAndUpdate?(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
    options: Record<string, unknown>,
  ): Promise<unknown>;
  deleteOne?(filter: Record<string, unknown>): Promise<unknown>;
  findOneAndDelete?(
    filter: Record<string, unknown>,
    options: Record<string, unknown>,
  ): Promise<unknown>;
}

type NoSqlRepositoryTarget =
  | NoSqlEngine
  | string
  | { targetId?: string; engine?: NoSqlEngine };

/**
 * Adaptador de persistencia documental y clave-valor.
 *
 * Resuelve el motor a partir del destino de cada operación. DynamoDB usa la
 * tabla products con id como clave y MongoDB usa la colección products con id
 * como identificador único. Los errores de los clientes se propagan; solo la
 * ausencia comprobada de un elemento se traduce a null o false.
 */
@Injectable()
export class NoSqlProductRepository implements ProductNoSqlStore {
  private static readonly RESOURCE_NAME = 'products';

  private readonly configuredTargetId: string;
  private readonly configuredEngine?: NoSqlEngine;

  constructor(
    private readonly dynamoDbClient: DynamoDbClient,
    private readonly mongoDbClient: MongoDbClient,
    @Optional()
    @Inject('NOSQL_PRODUCT_TARGET_ID')
    targetOrEngine?: NoSqlRepositoryTarget,
  ) {
    this.configuredTargetId = NoSqlProductRepository.readTargetId(targetOrEngine);
    this.configuredEngine = NoSqlProductRepository.readConfiguredEngine(targetOrEngine);
  }

  async create(input: ProductInput): Promise<Product>;
  async create(targetId: string, input: ProductInput): Promise<Product>;
  async create(
    inputOrTargetId: ProductInput | string,
    maybeInput?: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null>;
  async findById(targetId: string, productId: string): Promise<Product | null>;
  async findById(
    idOrTargetId: string,
    maybeProductId?: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: string, input: ProductInput): Promise<Product | null>;
  async update(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null>;
  async update(
    idOrTargetId: string,
    inputOrProductId: ProductInput | string,
    maybeInput?: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<boolean>;
  async remove(targetId: string, productId: string): Promise<boolean>;
  async remove(idOrTargetId: string, maybeProductId?: string): Promise<boolean> {
    throw new Error('TODO(reto): remove');
  }

  async delete(productId: string): Promise<boolean>;
  async delete(targetId: string, productId: string): Promise<boolean>;
  async delete(idOrTargetId: string, maybeProductId?: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }

  private async createInDynamo(
    targetId: string,
    input: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): createInDynamo');
  }

  private async findInDynamo(
    targetId: string,
    productId: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findInDynamo');
  }

  private async updateInDynamo(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): updateInDynamo');
  }

  private async deleteInDynamo(
    targetId: string,
    productId: string,
  ): Promise<boolean> {
    throw new Error('TODO(reto): deleteInDynamo');
  }

  private async createInMongo(
    targetId: string,
    input: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): createInMongo');
  }

  private async findInMongo(
    targetId: string,
    productId: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findInMongo');
  }

  private async updateInMongo(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): updateInMongo');
  }

  private async deleteInMongo(
    targetId: string,
    productId: string,
  ): Promise<boolean> {
    throw new Error('TODO(reto): deleteInMongo');
  }

  private get dynamo(): DynamoDbClientPort {
    return this.dynamoDbClient as unknown as DynamoDbClientPort;
  }

  private get mongo(): MongoDbClientPort {
    return this.mongoDbClient as unknown as MongoDbClientPort;
  }

  private async mongoCollection(targetId: string): Promise<MongoCollectionPort> {
    throw new Error('TODO(reto): mongoCollection');
  }

  private resolveCreateInvocation(
    inputOrTargetId: ProductInput | string,
    maybeInput?: ProductInput,
  ): { targetId: string; input: ProductInput } {
    if (typeof inputOrTargetId === 'string') {
      if (!maybeInput) {
        throw new Error('La entrada del producto es obligatoria');
      }
      return {
        targetId: this.canonicalTargetId(inputOrTargetId),
        input: maybeInput,
      };
    }
    return { targetId: this.configuredTargetId, input: inputOrTargetId };
  }

  private resolveUpdateInvocation(
    idOrTargetId: string,
    inputOrProductId: ProductInput | string,
    maybeInput?: ProductInput,
  ): { targetId: string; productId: string; input: ProductInput } {
    if (typeof inputOrProductId === 'string') {
      if (!maybeInput) {
        throw new Error('La entrada del producto es obligatoria');
      }
      return {
        targetId: this.canonicalTargetId(idOrTargetId),
        productId: inputOrProductId,
        input: maybeInput,
      };
    }
    return {
      targetId: this.configuredTargetId,
      productId: idOrTargetId,
      input: inputOrProductId,
    };
  }

  private engineFor(targetId: string): NoSqlEngine {
    throw new Error('TODO(reto): engineFor');
  }

  private canonicalTargetId(targetId: string): string {
    throw new Error('TODO(reto): canonicalTargetId');
  }

  private static readTargetId(value?: NoSqlRepositoryTarget): string {
    if (typeof value === 'string' && value.trim().length > 0) {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'mongodb' || normalized === 'mongo') {
        return 'mongodb';
      }
      if (normalized === 'dynamodb' || normalized === 'dynamo') {
        return 'dynamodb';
      }
      return value.trim();
    }
    if (value && typeof value === 'object') {
      return NoSqlProductRepository.readTargetId(
        value.targetId ?? value.engine ?? 'dynamodb',
      );
    }
    return 'dynamodb';
  }

  private static readConfiguredEngine(
    value?: NoSqlRepositoryTarget,
  ): NoSqlEngine | undefined {
    if (value && typeof value === 'object' && value.engine) {
      return value.engine;
    }
    const targetId =
      typeof value === 'string'
        ? value
        : value && typeof value === 'object'
          ? value.targetId
          : undefined;
    return NoSqlProductRepository.detectEngine(targetId);
  }

  private static detectEngine(value?: string): NoSqlEngine | undefined {
    if (!value) {
      return undefined;
    }
    const normalized = value.trim().toLowerCase();
    if (normalized.includes('mongo')) {
      return 'mongodb';
    }
    if (normalized.includes('dynamo')) {
      return 'dynamodb';
    }
    return undefined;
  }

  private readDynamoItem(response: unknown): Record<string, unknown> | null {
    throw new Error('TODO(reto): readDynamoItem');
  }

  private toProduct(
    value: unknown,
    targetId: string,
    fallbackId: string,
  ): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private wasNoMatch(result: unknown): boolean {
    throw new Error('TODO(reto): wasNoMatch');
  }

  private isMissingWriteResult(result: unknown): boolean {
    throw new Error('TODO(reto): isMissingWriteResult');
  }

  private asString(value: unknown): string | undefined {
    throw new Error('TODO(reto): asString');
  }

  private asNumber(value: unknown): number | undefined {
    throw new Error('TODO(reto): asNumber');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}