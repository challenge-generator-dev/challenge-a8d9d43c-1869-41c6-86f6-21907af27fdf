import {
  Inject,
  Injectable,
  Logger,
  OnApplicationShutdown,
  Optional,
} from '@nestjs/common';

import type { DatabaseTarget, NoSqlDatabaseTarget } from '../../domain/models/database.model';

/**
 * Configuración de conexión de MongoDB. Los campos de timeout y pool viven
 * aquí, en el tipo local del adaptador, para no depender del tipo tipado de
 * configuración que solo declara URI, base, colección y destino.
 */
export interface MongoDbConnectionSettings {
  readonly targetId?: string;
  readonly uri?: string;
  readonly database?: string;
  readonly collection?: string;
  readonly serverSelectionTimeoutMS?: number;
  readonly connectTimeoutMS?: number;
  readonly maxPoolSize?: number;
  readonly minPoolSize?: number;
}

export interface MongoDbConnectionConfig {
  readonly targetId: 'mongodb';
  readonly uri: string;
  readonly database: string;
  readonly collection: string;
}

export type MongoDbClientConfig =
  | MongoDbConnectionConfig
  | MongoDbConnectionSettings
  | string;

export interface MongoDbConnection {
  readonly targetId: string;
  readonly uri: string;
  readonly databaseName: string;
  readonly collectionName: string;
  readonly client: MongoClientLike;
  readonly database: MongoDatabaseLike;
  readonly collection: MongoCollectionLike;
}

export type MongoDbConnectionHandle = MongoDbConnection;
export type MongoDbClientConnection = MongoDbConnection;
export type MongoDbCollectionHandle = MongoCollectionLike;

export interface MongoDbDocument {
  readonly _id?: string;
  readonly id: string;
  readonly [key: string]: unknown;
}

export type MongoDbFilter<T extends object = MongoDbDocument> = {
  readonly [P in keyof T]?: T[P] | MongoDbFilterOperator<T[P]> | undefined;
} & {
  readonly [key: string]: unknown;
};

export interface MongoDbFilterOperator<T> {
  readonly $eq?: T;
  readonly $ne?: T;
  readonly $in?: readonly T[];
  readonly $nin?: readonly T[];
  readonly $gt?: T;
  readonly $gte?: T;
  readonly $lt?: T;
  readonly $lte?: T;
  readonly $exists?: boolean;
}

export interface MongoDbInsertResult {
  readonly acknowledged: boolean;
  readonly insertedId: string;
}

export type MongoDbFindOptions = Record<string, unknown>;
export type MongoDbUpdate = Record<string, unknown>;
export type MongoDbUpdateOptions = Record<string, unknown>;
export type MongoDbDeleteOptions = Record<string, unknown>;

export interface MongoDbWriteResult {
  readonly acknowledged: boolean;
  readonly matchedCount: number;
  readonly modifiedCount: number;
  readonly upsertedCount: number;
  readonly upsertedId: string | null;
  readonly raw: unknown;
}

export interface MongoDbDeleteResult {
  readonly acknowledged: boolean;
  readonly deletedCount: number;
  readonly raw: unknown;
}

export interface MongoDbBulkWriteResult {
  readonly acknowledged: boolean;
  readonly insertedCount: number;
  readonly matchedCount: number;
  readonly modifiedCount: number;
  readonly deletedCount: number;
  readonly upsertedCount: number;
  readonly raw: unknown;
}

/**
 * Token opcional para inyectar opciones explícitas (pruebas o módulos que
 * quieran sobrescribir la configuración por entorno).
 */
export const MONGODB_CLIENT_OPTIONS = 'MONGODB_CLIENT_OPTIONS';

export type MongoDbClientOptions =
  | MongoDbConnectionSettings
  | MongoDbConnectionConfig
  | (() => MongoDbConnectionSettings | MongoDbConnectionConfig);

export interface MongoDbClientOptionsProvider {
  getMongoDbOptions():
    | MongoDbConnectionSettings
    | MongoDbConnectionConfig
    | Promise<MongoDbConnectionSettings | MongoDbConnectionConfig>;
}

const MONGO_TARGET_ID = 'mongodb';
const DEFAULT_URI = 'mongodb://localhost:27017';
const DEFAULT_DATABASE = 'pragma_products';
const DEFAULT_COLLECTION = 'products';
const DEFAULT_CONNECT_TIMEOUT_MS = 10_000;
const DEFAULT_SERVER_SELECTION_TIMEOUT_MS = 5_000;
const DEFAULT_MAX_POOL_SIZE = 10;
const DEFAULT_MIN_POOL_SIZE = 0;

interface ResolvedMongoConfig {
  readonly targetId: string;
  readonly uri: string;
  readonly database: string;
  readonly collection: string;
  readonly serverSelectionTimeoutMS: number;
  readonly connectTimeoutMS: number;
  readonly maxPoolSize: number;
  readonly minPoolSize: number;
}

/**
 * Adaptador de infraestructura para MongoDB.
 *
 * Administra conexiones perezosas, resuelve base y colección, y expone
 * operaciones genéricas. La persistencia de productos vive en el repositorio
 * NoSQL; este adaptador solo gestiona el acceso al driver.
 *
 * Nada se conecta durante el arranque: el driver se carga y la conexión se
 * abre en el primer uso. Una falla de MongoDB se propaga a quien la pidió y
 * no tumba el proceso.
 */
@Injectable()
export class MongoDbClient implements OnApplicationShutdown {
  private readonly logger = new Logger(MongoDbClient.name);
  private readonly connections = new Map<string, Promise<MongoDbConnection>>();
  private driver?: MongoDriverLike;
  private shuttingDown = false;

  constructor(
    @Optional()
    @Inject(MONGODB_CLIENT_OPTIONS)
    private readonly options?: MongoDbClientOptions,
  ) {}

  /**
   * Obtiene (o crea perezosamente) una conexión reutilizable para el destino.
   *
   * @param target Destino de dominio, configuración, URI o `undefined` para
   *               usar únicamente el entorno.
   * @throws Error si la conexión no puede establecerse o la app se cierra.
   */
  async getConnection(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoDbConnection> {
    if (this.shuttingDown) {
      throw new Error('No se puede abrir una conexión de MongoDB durante el cierre de la aplicación.');
    }

    const config = await this.resolveConfig(target);
    const key = `${config.uri}|${config.database}`;

    const existing = this.connections.get(key);
    if (existing) {
      return existing;
    }

    const pending = this.openConnection(config);
    this.connections.set(key, pending);

    try {
      return await pending;
    } catch (error) {
      this.connections.delete(key);
      throw error;
    }
  }

  async getClient(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoClientLike> {
    const connection = await this.getConnection(target);
    return connection.client;
  }

  async getDatabase(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoDatabaseLike> {
    const connection = await this.getConnection(target);
    return connection.database;
  }

  /**
   * Devuelve la colección indicada o, si se omite, la colección configurada.
   */
  async getCollection(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<MongoCollectionLike> {
    const connection = await this.getConnection(target);

    if (!collectionName || collectionName.trim() === '') {
      return connection.collection;
    }

    return connection.database.collection(collectionName.trim());
  }

  async insertOne<T extends MongoDbDocument = MongoDbDocument>(
    document: T,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<MongoDbInsertResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.insertOne(this.asDocument(document));

    return {
      acknowledged: this.isAcknowledged(result),
      insertedId:
        this.asString(this.readField(result, 'insertedId')) ?? String(document.id),
    };
  }

  async find<T extends MongoDbDocument = MongoDbDocument>(
    filter: MongoDbFilter<T> | Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbFindOptions,
  ): Promise<T[]> {
    const collection = await this.getCollection(target, collectionName);
    const cursor = collection.find(this.asFilter(filter), options ?? {});
    const rows = await cursor.toArray();

    return rows.filter((row): row is T => this.isRecord(row)) as T[];
  }

  async findOne<T extends MongoDbDocument = MongoDbDocument>(
    filter: MongoDbFilter<T> | Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<T | null> {
    const collection = await this.getCollection(target, collectionName);
    const row = await collection.findOne(this.asFilter(filter));

    return this.isRecord(row) ? (row as T) : null;
  }

  async updateOne(
    filter: Record<string, unknown>,
    update: MongoDbUpdate,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbUpdateOptions,
  ): Promise<MongoDbWriteResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.updateOne(
      this.asFilter(filter),
      update,
      options ?? {},
    );

    return this.normalizeWriteResult(result);
  }

  async replaceOne(
    filter: Record<string, unknown>,
    replacement: MongoDbDocument,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbUpdateOptions,
  ): Promise<MongoDbWriteResult> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.replaceOne) {
      throw new Error('El driver de MongoDB configurado no expone replaceOne.');
    }

    const result = await collection.replaceOne(
      this.asFilter(filter),
      this.asDocument(replacement),
      options ?? {},
    );

    return this.normalizeWriteResult(result);
  }

  async deleteOne(
    filter: Record<string, unknown>,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbDeleteOptions,
  ): Promise<MongoDbDeleteResult> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.deleteOne) {
      throw new Error('El driver de MongoDB configurado no expone deleteOne.');
    }

    const result = await collection.deleteOne(this.asFilter(filter), options ?? {});
    return this.normalizeDeleteResult(result);
  }

  async deleteMany(
    filter: Record<string, unknown>,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbDeleteOptions,
  ): Promise<MongoDbDeleteResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.deleteMany(this.asFilter(filter), options ?? {});

    return this.normalizeDeleteResult(result);
  }

  async countDocuments(
    filter: Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<number> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.countDocuments) {
      throw new Error('El driver de MongoDB configurado no expone countDocuments.');
    }

    return this.asCount(await collection.countDocuments(this.asFilter(filter)));
  }

  /**
   * Cierra todas las conexiones abiertas. Un fallo al cerrar se registra y
   * no interrumpe el apagado.
   */
  async onApplicationShutdown(): Promise<void> {
    this.shuttingDown = true;
    const pending = [...this.connections.values()];
    this.connections.clear();

    await Promise.all(
      pending.map(async (connectionPromise) => {
        try {
          const connection = await connectionPromise;
          await connection.client.close?.();
        } catch (error) {
          this.logger.warn(`No se pudo cerrar una conexión de MongoDB: ${this.errorMessage(error)}`);
        }
      }),
    );
  }

  private async openConnection(config: ResolvedMongoConfig): Promise<MongoDbConnection> {
    const driver = this.getDriver();

    const client = new driver.MongoClient(config.uri, {
      serverSelectionTimeoutMS: config.serverSelectionTimeoutMS,
      connectTimeoutMS: config.connectTimeoutMS,
      maxPoolSize: config.maxPoolSize,
      minPoolSize: config.minPoolSize,
    });

    try {
      await client.connect?.();
    } catch (error) {
      this.logger.error(`No fue posible conectar con MongoDB (base ${config.database}): ${this.errorMessage(error)}`);
      throw error;
    }

    const database = client.db(config.database);
    const collection = database.collection(config.collection);

    this.logger.log(`Conexión a MongoDB establecida (base ${config.database}, colección ${config.collection}).`);

    return {
      targetId: config.targetId,
      uri: config.uri,
      databaseName: config.database,
      collectionName: config.collection,
      client,
      database,
      collection,
    };
  }

  private getDriver(): MongoDriverLike {
    if (!this.driver) {
      this.driver = require('mongodb') as MongoDriverLike;
    }

    return this.driver;
  }

  private async resolveConfig(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<ResolvedMongoConfig> {
    const optionSettings = await this.resolveOptionSettings();
    const targetSettings = this.settingsFromTarget(target);
    const merged: MongoDbConnectionSettings = { ...optionSettings, ...targetSettings };

    return {
      targetId: MONGO_TARGET_ID,
      uri: this.firstText(merged.uri, process.env.MONGODB_URI, DEFAULT_URI),
      database: this.firstText(merged.database, process.env.MONGODB_DB, DEFAULT_DATABASE),
      collection: this.firstText(
        merged.collection,
        process.env.MONGODB_COLLECTION,
        DEFAULT_COLLECTION,
      ),
      serverSelectionTimeoutMS:
        merged.serverSelectionTimeoutMS ?? DEFAULT_SERVER_SELECTION_TIMEOUT_MS,
      connectTimeoutMS: merged.connectTimeoutMS ?? DEFAULT_CONNECT_TIMEOUT_MS,
      maxPoolSize: merged.maxPoolSize ?? DEFAULT_MAX_POOL_SIZE,
      minPoolSize: merged.minPoolSize ?? DEFAULT_MIN_POOL_SIZE,
    };
  }

  private async resolveOptionSettings(): Promise<MongoDbConnectionSettings> {
    const raw = typeof this.options === 'function' ? this.options() : this.options;

    if (this.isOptionsProvider(raw)) {
      return this.copySettings(await raw.getMongoDbOptions());
    }

    return this.copySettings(raw);
  }

  private settingsFromTarget(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): MongoDbConnectionSettings {
    if (typeof target === 'string') {
      return target.includes('://') ? { uri: target } : {};
    }

    if (!this.isRecord(target)) {
      return {};
    }

    if (this.isDatabaseTarget(target)) {
      return {};
    }

    return this.copySettings(target as MongoDbConnectionSettings);
  }

  private copySettings(source: unknown): MongoDbConnectionSettings {
    if (!this.isRecord(source)) {
      return {};
    }

    return {
      uri: this.asText(source.uri),
      database: this.asText(source.database),
      collection: this.asText(source.collection),
      serverSelectionTimeoutMS: this.asPositiveNumber(source.serverSelectionTimeoutMS),
      connectTimeoutMS: this.asPositiveNumber(source.connectTimeoutMS),
      maxPoolSize: this.asPositiveNumber(source.maxPoolSize),
      minPoolSize: this.asPositiveNumber(source.minPoolSize),
    };
  }

  private normalizeWriteResult(result: unknown): MongoDbWriteResult {
    return {
      acknowledged: this.isAcknowledged(result),
      matchedCount: this.asCount(this.readField(result, 'matchedCount')),
      modifiedCount: this.asCount(this.readField(result, 'modifiedCount')),
      upsertedCount: this.asCount(this.readField(result, 'upsertedCount')),
      upsertedId: this.asString(this.readField(result, 'upsertedId')) ?? null,
      raw: result,
    };
  }

  private normalizeDeleteResult(result: unknown): MongoDbDeleteResult {
    return {
      acknowledged: this.isAcknowledged(result),
      deletedCount: this.asCount(this.readField(result, 'deletedCount')),
      raw: result,
    };
  }

  private asDocument(value: object): Record<string, unknown> {
    if (!this.isRecord(value)) {
      throw new Error('El documento de MongoDB debe ser un objeto.');
    }

    return value;
  }

  private asFilter(
    filter: MongoDbFilter<object> | Record<string, unknown> | undefined,
  ): Record<string, unknown> {
    return this.isRecord(filter) ? filter : {};
  }

  private asCount(value: unknown): number {
    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      return Math.floor(value);
    }

    if (typeof value === 'bigint') {
      return Number(value);
    }

    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0;
    }

    return 0;
  }

  private asPositiveNumber(value: unknown): number | undefined {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
      return Math.floor(value);
    }

    return undefined;
  }

  private asText(value: unknown): string | undefined {
    if (typeof value !== 'string') {
      return undefined;
    }

    const trimmed = value.trim();
    return trimmed === '' ? undefined : trimmed;
  }

  private asString(value: unknown): string | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'number' || typeof value === 'bigint') {
      return String(value);
    }

    if (this.isObjectIdLike(value)) {
      return value.toHexString();
    }

    return String(value);
  }

  private firstText(...values: Array<string | undefined>): string {
    for (const value of values) {
      const text = this.asText(value);
      if (text) {
        return text;
      }
    }

    return '';
  }

  private readField(source: unknown, key: string): unknown {
    return this.isRecord(source) ? source[key] : undefined;
  }

  private isAcknowledged(value: unknown): boolean {
    return this.readField(value, 'acknowledged') === true;
  }

  private isDatabaseTarget(value: unknown): boolean {
    return (
      this.isRecord(value) &&
      typeof value.id === 'string' &&
      typeof value.engine === 'string' &&
      typeof value.kind === 'string' &&
      value.engine !== 'mongodb' &&
      value.noSqlEngine !== 'mongodb'
    );
  }

  private isOptionsProvider(value: unknown): value is MongoDbClientOptionsProvider {
    return (
      this.isRecord(value) &&
      typeof (value as { getMongoDbOptions?: unknown }).getMongoDbOptions === 'function'
    );
  }

  private isObjectIdLike(value: unknown): value is { toHexString(): string } {
    return (
      this.isRecord(value) &&
      typeof (value as { toHexString?: unknown }).toHexString === 'function'
    );
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === 'string') {
      return error;
    }

    return 'Error desconocido';
  }
}

interface MongoClientLike {
  connect?(): Promise<unknown>;
  close?(): Promise<unknown>;
  db(name: string): MongoDatabaseLike;
}

interface MongoDatabaseLike {
  collection(name: string): MongoCollectionLike;
  command?(command: Record<string, unknown>): Promise<unknown>;
}

interface MongoCursorLike {
  toArray(): Promise<unknown[]>;
}

interface MongoCollectionLike {
  insertOne(document: Record<string, unknown>): Promise<unknown>;
  findOne(filter: Record<string, unknown>): Promise<unknown>;
  find(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): MongoCursorLike;
  updateOne(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  replaceOne?(
    filter: Record<string, unknown>,
    replacement: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  deleteOne?(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  deleteMany(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  countDocuments?(filter: Record<string, unknown>): Promise<unknown>;
}

interface MongoDriverLike {
  MongoClient: new (
    uri: string,
    options?: Record<string, unknown>,
  ) => MongoClientLike;
}