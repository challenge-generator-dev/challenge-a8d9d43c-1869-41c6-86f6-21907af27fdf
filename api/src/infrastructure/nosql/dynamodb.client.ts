import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import {
  CreateTableCommand,
  DescribeTableCommand,
  DynamoDBClient,
  ListTablesCommand,
} from '@aws-sdk/client-dynamodb';
import type {
  CreateTableCommandInput,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import type {
  DeleteCommandInput,
  GetCommandInput,
  PutCommandInput,
  QueryCommandInput,
  ScanCommandInput,
  UpdateCommandInput,
} from '@aws-sdk/lib-dynamodb';
import { getDynamoDbConnectionConfig } from '../../config/database.config';
import type { DynamoDbConnectionConfig } from '../../config/database.config';

type DynamoRecord = Record<string, unknown>;

type DynamoOperation =
  | 'put'
  | 'get'
  | 'update'
  | 'delete'
  | 'query'
  | 'scan'
  | 'createTable'
  | 'describeTable'
  | 'listTables'
  | 'unknown';

/**
 * Adaptador de bajo nivel para DynamoDB.
 *
 * Se limita a operaciones genericas de elementos y administracion minima de
 * tabla que necesita el aprovisionamiento. No conoce Product ni las reglas
 * CRUD; los repositorios construyen los comandos y traducen las respuestas.
 */
@Injectable()
export class DynamoDbClient implements OnModuleDestroy {
  private static readonly DOCUMENT_COMMAND_NAMES: ReadonlySet<string> = new Set([
    'PutCommand',
    'GetCommand',
    'UpdateCommand',
    'DeleteCommand',
    'QueryCommand',
    'ScanCommand',
    'BatchGetCommand',
    'BatchWriteCommand',
    'TransactGetCommand',
    'TransactWriteCommand',
  ]);

  private readonly logger = new Logger(DynamoDbClient.name);
  private baseClient?: DynamoDBClient;
  private documentClient?: DynamoDBDocumentClient;
  private cachedConfiguration?: DynamoDbConnectionConfig;

  /**
   * Punto de entrada compatible con el puerto declarado por los repositorios.
   * Acepta comandos del SDK, comandos del DocumentClient o descripciones
   * planas con una propiedad operation/action.
   */
  async send(targetId: string, command: unknown): Promise<unknown>;
  async send(command: unknown): Promise<unknown>;
  async send(targetOrCommand: unknown, maybeCommand?: unknown): Promise<unknown> {
    const targetId =
      typeof targetOrCommand === 'string' && maybeCommand !== undefined ? targetOrCommand : 'dynamodb';
    const command = maybeCommand !== undefined ? maybeCommand : targetOrCommand;

    if (command === undefined || command === null) {
      throw new Error('El comando DynamoDB es obligatorio');
    }
    if (typeof command !== 'object') {
      throw new Error('El comando DynamoDB debe ser un objeto');
    }

    if (this.isDocumentCommand(command)) {
      return this.getDocumentClient().send(command as PutCommand);
    }
    if (this.isNativeCommand(command)) {
      return this.getBaseClient().send(command as never);
    }
    return this.sendPlain(targetId, command as DynamoRecord);
  }

  async putItem(item: DynamoRecord, tableName?: string): Promise<void> {
    const input: PutCommandInput = {
      TableName: this.resolveTableName(tableName),
      Item: item as PutCommandInput['Item'],
    };
    await this.getDocumentClient().send(new PutCommand(input));
  }

  async getItem(key: DynamoRecord, tableName?: string): Promise<DynamoRecord | null> {
    const input: GetCommandInput = {
      TableName: this.resolveTableName(tableName),
      Key: key as GetCommandInput['Key'],
    };
    const response = await this.getDocumentClient().send(new GetCommand(input));
    return (response.Item as DynamoRecord | undefined) ?? null;
  }

  async updateItem(
    key: DynamoRecord,
    attributes: DynamoRecord,
    tableName?: string,
  ): Promise<DynamoRecord | null> {
    const input = this.buildUpdateInput('dynamodb', {
      Key: key,
      updates: attributes,
      TableName: tableName,
    });
    const response = await this.getDocumentClient().send(new UpdateCommand(input));
    return (response.Attributes as DynamoRecord | undefined) ?? null;
  }

  async deleteItem(key: DynamoRecord, tableName?: string): Promise<boolean> {
    const input = this.buildDeleteInput('dynamodb', {
      Key: key,
      TableName: tableName,
      ReturnValues: 'ALL_OLD',
    });
    const response = await this.getDocumentClient().send(new DeleteCommand(input));
    return response.Attributes !== undefined;
  }

  async tableExists(tableName?: string): Promise<boolean> {
    const name = this.resolveTableName(tableName);
    try {
      await this.getBaseClient().send(new DescribeTableCommand({ TableName: name }));
      return true;
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return false;
      }
      throw error;
    }
  }

  async hasTable(tableName?: string): Promise<boolean> {
    return this.tableExists(tableName);
  }

  async describeTable(tableName?: string): Promise<unknown> {
    const name = this.resolveTableName(tableName);
    return this.getBaseClient().send(new DescribeTableCommand({ TableName: name }));
  }

  async createTable(definition: unknown): Promise<unknown> {
    const input = this.buildCreateTableInput(definition);
    try {
      return await this.getBaseClient().send(new CreateTableCommand(input));
    } catch (error) {
      if (this.isResourceInUseError(error)) {
        return this.describeTable(input.TableName);
      }
      throw error;
    }
  }

  async ensureTable(definition: unknown): Promise<boolean> {
    const tableName = this.extractTableName(definition);
    if (await this.tableExists(tableName)) {
      return false;
    }
    await this.createTable(definition);
    return true;
  }

  async createTableIfNotExists(definition: unknown): Promise<boolean> {
    return this.ensureTable(definition);
  }

  async provisionTable(definition: unknown): Promise<boolean> {
    return this.ensureTable(definition);
  }

  async onModuleDestroy(): Promise<void> {
    this.destroy();
  }

  destroy(): void {
    if (this.baseClient) {
      this.baseClient.destroy();
      this.baseClient = undefined;
    }
    this.documentClient = undefined;
  }

  private getBaseClient(): DynamoDBClient {
    if (!this.baseClient) {
      this.baseClient = new DynamoDBClient(this.buildClientConfig());
    }
    return this.baseClient;
  }

  private getDocumentClient(): DynamoDBDocumentClient {
    if (!this.documentClient) {
      this.documentClient = DynamoDBDocumentClient.from(this.getBaseClient(), {
        marshallOptions: {
          removeUndefinedValues: true,
        },
      });
    }
    return this.documentClient;
  }

  private buildClientConfig(): DynamoDBClientConfig {
    const config = this.configuration();
    const clientConfig: DynamoDBClientConfig = { region: config.region };
    const endpoint =
      config.endpoint ??
      this.optionalEnv('AWS_ENDPOINT_URL') ??
      this.optionalEnv('AWS_ENDPOINT_URL_DYNAMODB');

    if (endpoint) {
      clientConfig.endpoint = endpoint;
    }

    const accessKeyId = config.credentials?.accessKeyId ?? this.optionalEnv('AWS_ACCESS_KEY_ID');
    const secretAccessKey = config.credentials?.secretAccessKey ?? this.optionalEnv('AWS_SECRET_ACCESS_KEY');

    if (accessKeyId && secretAccessKey) {
      clientConfig.credentials = { accessKeyId, secretAccessKey };
    } else if (endpoint) {
      clientConfig.credentials = { accessKeyId: 'local', secretAccessKey: 'local' };
    }

    return clientConfig;
  }

  private configuration(): DynamoDbConnectionConfig {
    if (this.cachedConfiguration) {
      return this.cachedConfiguration;
    }

    try {
      this.cachedConfiguration = getDynamoDbConnectionConfig('dynamodb');
    } catch (error) {
      this.logger.warn('Configuracion de DynamoDB invalida; se aplican valores por defecto locales.');
      this.cachedConfiguration = {
        targetId: 'dynamodb',
        region: this.readEnv('AWS_REGION', 'us-east-1'),
        tableName: this.readEnv('DYNAMODB_TABLE', 'products'),
      };
    }
    return this.cachedConfiguration;
  }

  private isDocumentCommand(command: object): boolean {
    const name = command.constructor?.name ?? '';
    return DynamoDbClient.DOCUMENT_COMMAND_NAMES.has(name);
  }

  private isNativeCommand(command: object): boolean {
    const name = command.constructor?.name ?? '';
    return name.endsWith('Command') && !DynamoDbClient.DOCUMENT_COMMAND_NAMES.has(name);
  }

  private async sendPlain(targetId: string, command: DynamoRecord): Promise<unknown> {
    const operation = this.operationOf(command);
    const tableName = this.tableNameFrom(command, targetId);

    switch (operation) {
      case 'put':
        await this.putItem(this.recordOf(command.Item ?? command.item), tableName);
        return {};
      case 'get':
        return this.getItem(this.recordOf(command.Key ?? command.key), tableName);
      case 'update':
        return this.updateItem(
          this.recordOf(command.Key ?? command.key),
          this.recordOf(command.Attributes ?? command.attributes ?? command.updates),
          tableName,
        );
      case 'delete':
        return this.deleteItem(this.recordOf(command.Key ?? command.key), tableName);
      case 'describeTable':
        return this.describeTable(tableName);
      case 'createTable':
        return this.createTable({ ...command, TableName: tableName });
      case 'listTables':
        return this.getBaseClient().send(new ListTablesCommand({}));
      case 'query':
        return this.getDocumentClient().send(
          new QueryCommand({ ...(command as QueryCommandInput), TableName: tableName }),
        );
      case 'scan':
        return this.getDocumentClient().send(
          new ScanCommand({ ...(command as ScanCommandInput), TableName: tableName }),
        );
      default:
        throw new Error(`Operacion DynamoDB no soportada: ${operation}`);
    }
  }

  private operationOf(command: DynamoRecord): DynamoOperation {
    const raw = this.firstString(command.operation, command.action) ?? '';
    const normalized = raw.toLowerCase().replace(/command$/, '');
    switch (normalized) {
      case 'put':
      case 'putitem':
        return 'put';
      case 'get':
      case 'getitem':
        return 'get';
      case 'update':
      case 'updateitem':
        return 'update';
      case 'delete':
      case 'deleteitem':
        return 'delete';
      case 'query':
        return 'query';
      case 'scan':
        return 'scan';
      case 'createtable':
        return 'createTable';
      case 'describetable':
        return 'describeTable';
      case 'listtables':
        return 'listTables';
      default:
        return 'unknown';
    }
  }

  private buildUpdateInput(
    targetId: string,
    payload: { Key: DynamoRecord; updates: DynamoRecord; TableName?: string },
  ): UpdateCommandInput {
    const names: Record<string, string> = {};
    const values: Record<string, unknown> = {};
    const assignments: string[] = [];

    Object.entries(payload.updates).forEach(([key, value], index) => {
      const nameToken = `#f${index}`;
      const valueToken = `:v${index}`;
      names[nameToken] = key;
      values[valueToken] = value;
      assignments.push(`${nameToken} = ${valueToken}`);
    });

    if (assignments.length === 0) {
      throw new Error('La actualizacion DynamoDB requiere al menos un atributo');
    }

    return {
      TableName: this.resolveTableName(payload.TableName, targetId),
      Key: payload.Key as UpdateCommandInput['Key'],
      UpdateExpression: `SET ${assignments.join(', ')}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values as UpdateCommandInput['ExpressionAttributeValues'],
      ConditionExpression: 'attribute_exists(id)',
      ReturnValues: 'ALL_NEW',
    };
  }

  private buildDeleteInput(
    targetId: string,
    payload: { Key: DynamoRecord; TableName?: string; ReturnValues: 'ALL_OLD' },
  ): DeleteCommandInput {
    return {
      TableName: this.resolveTableName(payload.TableName, targetId),
      Key: payload.Key as DeleteCommandInput['Key'],
      ConditionExpression: 'attribute_exists(id)',
      ReturnValues: payload.ReturnValues,
    };
  }

  private buildCreateTableInput(definition: unknown): CreateTableCommandInput {
    const record = this.isRecord(definition) ? definition : {};
    const nested = this.isRecord(record.input) ? record.input : record;
    const tableName = this.extractTableName(definition);
    const keySchema = (nested.KeySchema ?? [{ AttributeName: 'id', KeyType: 'HASH' }]) as CreateTableCommandInput['KeySchema'];
    const attributeDefinitions = (nested.AttributeDefinitions ?? [
      { AttributeName: 'id', AttributeType: 'S' },
    ]) as CreateTableCommandInput['AttributeDefinitions'];

    return {
      TableName: tableName,
      KeySchema: keySchema,
      AttributeDefinitions: attributeDefinitions,
      BillingMode: 'PAY_PER_REQUEST',
    };
  }

  private extractTableName(definition: unknown): string {
    if (typeof definition === 'string' && definition.trim().length > 0) {
      return definition.trim();
    }

    const record = this.isRecord(definition) ? definition : {};
    const nested = this.isRecord(record.input) ? record.input : {};
    const explicit = this.firstString(
      record.TableName,
      record.tableName,
      record.name,
      nested.TableName,
      nested.tableName,
      nested.name,
    );

    return explicit ?? this.resolveTableName();
  }

  private tableNameFrom(payload: DynamoRecord, targetId?: string): string {
    const explicit = this.firstString(payload.TableName, payload.tableName, payload.table);
    return this.resolveTableName(explicit, targetId);
  }

  private resolveTableName(tableName?: string, targetId?: string): string {
    if (tableName && tableName.trim().length > 0) {
      return tableName.trim();
    }

    if (targetId && targetId !== 'dynamodb') {
      const suffix = targetId.toUpperCase().replace(/[^A-Z0-9]/g, '_');
      const specific = this.optionalEnv('DYNAMODB_TABLE_' + suffix);
      if (specific) {
        return specific;
      }
    }

    const configured = this.configuration().tableName;
    if (configured && configured.trim().length > 0) {
      return configured.trim();
    }
    return this.readEnv('DYNAMODB_TABLE', 'products');
  }

  private recordOf(value: unknown): DynamoRecord {
    return this.isRecord(value) ? value : {};
  }

  private isNotFoundError(error: unknown): boolean {
    if (!error || typeof error !== 'object') {
      return false;
    }
    const candidate = error as { name?: string; __type?: string; $metadata?: { httpStatusCode?: number } };
    return (
      candidate.name === 'ResourceNotFoundException' ||
      (candidate.__type ?? '').includes('ResourceNotFound') ||
      candidate.$metadata?.httpStatusCode === 404
    );
  }

  private isResourceInUseError(error: unknown): boolean {
    if (!error || typeof error !== 'object') {
      return false;
    }
    const candidate = error as { name?: string; __type?: string };
    return (
      candidate.name === 'ResourceInUseException' || (candidate.__type ?? '').includes('ResourceInUse')
    );
  }

  private firstString(...values: unknown[]): string | undefined {
    for (const value of values) {
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private isRecord(value: unknown): value is DynamoRecord {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private readEnv(name: string, fallback: string): string {
    const value = process.env[name];
    if (value === undefined) {
      return fallback;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
  }

  private optionalEnv(name: string): string | undefined {
    const value = process.env[name];
    if (value === undefined) {
      return undefined;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
}