import {
  DatabaseEngine,
  DatabaseKind,
  DatabaseTarget,
  DatabaseTargetId,
  NoSqlEngine,
  ProvisioningPlan,
  SqlDialect,
} from '../domain/models/database.model';

/**
 * Catalogo cerrado de destinos. El orden tambien se usa para presentar el
 * reporte de verificacion: primero los motores SQL y despues los NoSQL.
 */
const SQL_PLANS: Record<SqlDialect, ProvisioningPlan> = {
  mysql: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para MySQL con clave primaria sobre id.',
    statements: [
      'CREATE TABLE IF NOT EXISTS products (id VARCHAR(64) NOT NULL, name VARCHAR(200) NOT NULL, price DECIMAL(18,2) NOT NULL, stock INT NOT NULL, PRIMARY KEY (id)) ENGINE=InnoDB',
    ],
  },
  postgresql: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para PostgreSQL con clave primaria sobre id.',
    statements: [
      'CREATE TABLE IF NOT EXISTS products (id VARCHAR(64) PRIMARY KEY, name VARCHAR(200) NOT NULL, price NUMERIC(18,2) NOT NULL, stock INTEGER NOT NULL)',
    ],
  },
  sqlserver: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para SQL Server con comprobacion previa en el catalogo del sistema.',
    statements: [
      "IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'products') BEGIN CREATE TABLE products (id NVARCHAR(64) NOT NULL PRIMARY KEY, name NVARCHAR(200) NOT NULL, price DECIMAL(18,2) NOT NULL, stock INT NOT NULL) END",
    ],
  },
};

const NOSQL_PLANS: Record<NoSqlEngine, ProvisioningPlan> = {
  dynamodb: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para DynamoDB con id como clave de particion.',
    statements: [
      'CreateTable products: partition key id (String), billing mode PAY_PER_REQUEST, only if the table does not exist',
    ],
  },
  mongodb: {
    resourceKind: 'collection',
    resourceName: 'products',
    description: 'Coleccion products para MongoDB con indice unico sobre id.',
    statements: [
      'db.products.createIndex({ id: 1 }, { unique: true, name: "products_id_unique" })',
    ],
  },
};

export const DATABASE_TARGETS: readonly DatabaseTarget[] = [
  {
    id: 'mysql',
    engine: 'mysql',
    kind: 'sql',
    label: 'MySQL',
    dialect: 'mysql',
    provisioning: SQL_PLANS.mysql,
  },
  {
    id: 'postgresql',
    engine: 'postgresql',
    kind: 'sql',
    label: 'PostgreSQL',
    dialect: 'postgresql',
    provisioning: SQL_PLANS.postgresql,
  },
  {
    id: 'sqlserver',
    engine: 'sqlserver',
    kind: 'sql',
    label: 'SQL Server',
    dialect: 'sqlserver',
    provisioning: SQL_PLANS.sqlserver,
  },
  {
    id: 'dynamodb',
    engine: 'dynamodb',
    kind: 'nosql',
    label: 'Amazon DynamoDB',
    noSqlEngine: 'dynamodb',
    provisioning: NOSQL_PLANS.dynamodb,
  },
  {
    id: 'mongodb',
    engine: 'mongodb',
    kind: 'nosql',
    label: 'MongoDB',
    noSqlEngine: 'mongodb',
    provisioning: NOSQL_PLANS.mongodb,
  },
];

export const DATABASE_TARGET_CATALOG = DATABASE_TARGETS;

export const SQL_TARGET_IDS: readonly SqlDialect[] = ['mysql', 'postgresql', 'sqlserver'];

export const NOSQL_TARGET_IDS: readonly NoSqlEngine[] = ['dynamodb', 'mongodb'];

export interface SqlConnectionConfig {
  targetId: SqlDialect;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export interface DynamoDbConnectionConfig {
  targetId: 'dynamodb';
  region: string;
  tableName: string;
  endpoint?: string;
  credentials?: {
    accessKeyId: string;
    secretAccessKey: string;
  };
}

export interface MongoDbConnectionConfig {
  targetId: 'mongodb';
  uri: string;
  database: string;
  collection: string;
}

export type DatabaseConnectionConfig =
  | SqlConnectionConfig
  | DynamoDbConnectionConfig
  | MongoDbConnectionConfig;

export type SqlConnectionSettings = SqlConnectionConfig;
export type DynamoDbConnectionSettings = DynamoDbConnectionConfig;
export type MongoDbConnectionSettings = MongoDbConnectionConfig;

function readEnv(name: string, fallback = ''): string {
  const value = process.env[name];
  return value === undefined || value === '' ? fallback : value;
}

function readPort(name: string, fallback: number): number {
  const raw = readEnv(name);
  if (raw === '') {
    return fallback;
  }

  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

/**
 * Resuelve un destino exclusivamente contra la lista blanca. Cualquier valor
 * fuera del catalogo se rechaza antes de construir cadenas de conexion.
 */
export function resolveDatabaseTarget(targetId: string): DatabaseTarget {
  const normalized = typeof targetId === 'string' ? targetId.trim().toLowerCase() : '';
  const target = DATABASE_TARGETS.find((candidate) => candidate.id === normalized);

  if (!target) {
    throw new Error(`Unknown database target: ${String(targetId)}`);
  }

  return target;
}

export function findDatabaseTarget(targetId: string): DatabaseTarget | undefined {
  const normalized = typeof targetId === 'string' ? targetId.trim().toLowerCase() : '';
  return DATABASE_TARGETS.find((candidate) => candidate.id === normalized);
}

export function isDatabaseTargetId(value: string): value is DatabaseTargetId {
  return findDatabaseTarget(value) !== undefined;
}

export function listDatabaseTargets(): DatabaseTarget[] {
  return [...DATABASE_TARGETS];
}

export function listSqlTargets(): DatabaseTarget[] {
  return DATABASE_TARGETS.filter((target) => target.kind === 'sql');
}

export function listNoSqlTargets(): DatabaseTarget[] {
  return DATABASE_TARGETS.filter((target) => target.kind === 'nosql');
}

/**
 * Lee la configuracion relacional solo cuando el adaptador la solicita.
 * Los valores por defecto permiten desarrollo local sin hacer obligatorio
 * un archivo de entorno; las credenciales reales siempre provienen de env.
 */
export function getSqlConnectionConfig(targetId: string): SqlConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.kind !== 'sql' || !target.dialect) {
    throw new Error(`Database target ${target.id} is not a SQL target`);
  }

  switch (target.dialect) {
    case 'mysql':
      return {
        targetId: 'mysql',
        host: readEnv('MYSQL_HOST', 'localhost'),
        port: readPort('MYSQL_PORT', 3306),
        user: readEnv('MYSQL_USER', 'root'),
        password: readEnv('MYSQL_PASSWORD'),
        database: readEnv('MYSQL_DATABASE', 'app'),
      };
    case 'postgresql':
      return {
        targetId: 'postgresql',
        host: readEnv('POSTGRES_HOST', 'localhost'),
        port: readPort('POSTGRES_PORT', 5432),
        user: readEnv('POSTGRES_USER', 'postgres'),
        password: readEnv('POSTGRES_PASSWORD'),
        database: readEnv('POSTGRES_DATABASE', 'app'),
      };
    case 'sqlserver':
      return {
        targetId: 'sqlserver',
        host: readEnv('SQLSERVER_HOST', 'localhost'),
        port: readPort('SQLSERVER_PORT', 1433),
        user: readEnv('SQLSERVER_USER', 'sa'),
        password: readEnv('SQLSERVER_PASSWORD'),
        database: readEnv('SQLSERVER_DATABASE', 'master'),
      };
  }
}

export function getDynamoDbConnectionConfig(targetId = 'dynamodb'): DynamoDbConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.id !== 'dynamodb') {
    throw new Error(`Database target ${target.id} is not DynamoDB`);
  }

  const accessKeyId = readEnv('AWS_ACCESS_KEY_ID');
  const secretAccessKey = readEnv('AWS_SECRET_ACCESS_KEY');
  const endpoint = readEnv('DYNAMODB_ENDPOINT');

  return {
    targetId: 'dynamodb',
    region: readEnv('DYNAMODB_REGION', readEnv('AWS_REGION', 'us-east-1')),
    tableName: readEnv('DYNAMODB_TABLE', 'products'),
    endpoint: endpoint === '' ? undefined : endpoint,
    credentials:
      accessKeyId !== '' && secretAccessKey !== ''
        ? { accessKeyId, secretAccessKey }
        : undefined,
  };
}

export function getMongoDbConnectionConfig(targetId = 'mongodb'): MongoDbConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.id !== 'mongodb') {
    throw new Error(`Database target ${target.id} is not MongoDB`);
  }

  return {
    targetId: 'mongodb',
    uri: readEnv('MONGODB_URI', 'mongodb://localhost:27017'),
    database: readEnv('MONGODB_DATABASE', 'app'),
    collection: readEnv('MONGODB_COLLECTION', 'products'),
  };
}

export function getDatabaseConnectionConfig(targetId: string): DatabaseConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.kind === 'sql') {
    return getSqlConnectionConfig(target.id);
  }

  return target.id === 'dynamodb'
    ? getDynamoDbConnectionConfig(target.id)
    : getMongoDbConnectionConfig(target.id);
}

/**
 * Alias de compatibilidad para los adaptadores, que pueden nombrar la
 * configuracion como "settings" sin duplicar la logica de lectura de entorno.
 */
export const getSqlConnectionSettings = getSqlConnectionConfig;
export const getDynamoDbConnectionSettings = getDynamoDbConnectionConfig;
export const getMongoDbConnectionSettings = getMongoDbConnectionConfig;
export const getDatabaseTarget = resolveDatabaseTarget;
export const getTargetById = resolveDatabaseTarget;
export const getDatabaseTargets = listDatabaseTargets;

export type { DatabaseEngine, DatabaseKind, DatabaseTarget, DatabaseTargetId, NoSqlEngine, SqlDialect };