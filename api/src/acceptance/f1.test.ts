import { DatabaseTarget, NoSqlEngine, SqlDialect } from '../domain/models/database.model';
import { DynamoDbClient } from '../infrastructure/nosql/dynamodb.client';
import { MongoDbClient } from '../infrastructure/nosql/mongodb.client';
import { SchemaProvisioner } from '../infrastructure/schema/schema-provisioner';
import { SqlClient } from '../infrastructure/sql/sql.client';

class SqlClientDouble {
  readonly scripts: Array<{ targetId: string; script: string }> = [];

  async executeScript(targetId: string, script: string): Promise<void> {
    this.scripts.push({ targetId, script });
  }
}

class DynamoDbClientDouble {
  readonly tables = new Set<string>();
  readonly createInputs: Array<Record<string, unknown>> = [];

  async send(targetId: string, command: { input: Record<string, unknown> }): Promise<unknown> {
    if (targetId !== 'dynamodb') {
      throw new Error(`Destino DynamoDB inesperado: ${targetId}`);
    }

    const commandName = command.constructor.name;
    const tableName = String(command.input.TableName);

    if (commandName === 'DescribeTableCommand') {
      if (!this.tables.has(tableName)) {
        const error = new Error(`La tabla ${tableName} no existe`);
        error.name = 'ResourceNotFoundException';
        throw error;
      }
      return { Table: { TableName: tableName, TableStatus: 'ACTIVE' } };
    }

    if (commandName === 'CreateTableCommand') {
      if (this.tables.has(tableName)) {
        const error = new Error(`La tabla ${tableName} ya existe`);
        error.name = 'ResourceInUseException';
        throw error;
      }
      this.createInputs.push(command.input);
      this.tables.add(tableName);
      return { TableDescription: { TableName: tableName } };
    }

    throw new Error(`Comando no soportado por el doble: ${commandName}`);
  }
}

class MongoCollectionDouble {
  readonly indexes = new Map<string, { keys: Record<string, number>; options: Record<string, unknown> }>();

  async createIndex(keys: Record<string, number>, options: Record<string, unknown>): Promise<string> {
    const name = String(options.name);
    this.indexes.set(name, { keys, options });
    return name;
  }
}

class MongoDatabaseDouble {
  readonly collections = new Map<string, MongoCollectionDouble>();
  readonly createCalls: string[] = [];

  listCollections(filter: { name?: string }): { toArray: () => Promise<Array<{ name: string }>> } {
    const names = Array.from(this.collections.keys()).filter(
      (name) => filter.name === undefined || filter.name === name,
    );
    return {
      toArray: async () => names.map((name) => ({ name })),
    };
  }

  async createCollection(name: string): Promise<void> {
    this.createCalls.push(name);
    if (!this.collections.has(name)) {
      this.collections.set(name, new MongoCollectionDouble());
    }
  }

  collection(name: string): MongoCollectionDouble {
    if (!this.collections.has(name)) {
      this.collections.set(name, new MongoCollectionDouble());
    }
    return this.collections.get(name) as MongoCollectionDouble;
  }
}

class MongoDbClientDouble {
  readonly database = new MongoDatabaseDouble();

  async getDatabase(targetId: string): Promise<MongoDatabaseDouble> {
    if (targetId !== 'mongodb') {
      throw new Error(`Destino MongoDB inesperado: ${targetId}`);
    }
    return this.database;
  }
}

function sqlTarget(dialect: SqlDialect): DatabaseTarget {
  return {
    id: dialect,
    engine: dialect,
    kind: 'sql',
    label: dialect,
    dialect,
    provisioning: {
      resourceKind: 'table',
      resourceName: 'products',
      description: 'Tabla de productos',
      statements: [],
    },
  };
}

function noSqlTarget(engine: NoSqlEngine): DatabaseTarget {
  return {
    id: engine,
    engine,
    kind: 'nosql',
    label: engine,
    noSqlEngine: engine,
    provisioning: {
      resourceKind: engine === 'dynamodb' ? 'table' : 'collection',
      resourceName: 'products',
      description: 'Estructura de productos',
      statements: [],
    },
  };
}

function buildProvisioner(
  sql: SqlClientDouble,
  dynamo: DynamoDbClientDouble,
  mongo: MongoDbClientDouble,
): SchemaProvisioner {
  return new SchemaProvisioner(
    sql as unknown as SqlClient,
    dynamo as unknown as DynamoDbClient,
    mongo as unknown as MongoDbClient,
  );
}

describe('SchemaProvisioner', () => {
  it('crea la estructura SQL en los tres motores', async () => {
    const sql = new SqlClientDouble();
    const provisioner = buildProvisioner(sql, new DynamoDbClientDouble(), new MongoDbClientDouble());

    await provisioner.provision(sqlTarget('mysql'));
    await provisioner.provision(sqlTarget('postgresql'));
    await provisioner.provision(sqlTarget('sqlserver'));

    expect(sql.scripts.map((entry) => entry.targetId)).toEqual(['mysql', 'postgresql', 'sqlserver']);

    const mysql = sql.scripts[0].script;
    expect(mysql).toContain('CREATE TABLE IF NOT EXISTS');
    expect(mysql).toContain('`id`');
    expect(mysql).toContain('`name`');
    expect(mysql).toContain('`price`');
    expect(mysql).toContain('`stock`');
    expect(mysql).toContain('PRIMARY KEY');
    expect(mysql).toContain('ENGINE=InnoDB');

    const postgresql = sql.scripts[1].script;
    expect(postgresql).toContain('CREATE TABLE IF NOT EXISTS');
    expect(postgresql).toContain('"id"');
    expect(postgresql).toContain('"name"');
    expect(postgresql).toContain('NUMERIC(18,2)');
    expect(postgresql).toContain('INTEGER');
    expect(postgresql).not.toContain('`');

    const sqlServer = sql.scripts[2].script;
    expect(sqlServer).toContain('IF OBJECT_ID');
    expect(sqlServer).toContain('[id]');
    expect(sqlServer).toContain('[name]');
    expect(sqlServer).toContain('[price]');
    expect(sqlServer).toContain('[stock]');
    expect(sqlServer).toContain('NVARCHAR');
    expect(sqlServer).toContain('PRIMARY KEY');
  });

  it('crea la estructura NoSQL en DynamoDB y MongoDB', async () => {
    const dynamo = new DynamoDbClientDouble();
    const mongo = new MongoDbClientDouble();
    const provisioner = buildProvisioner(new SqlClientDouble(), dynamo, mongo);

    await provisioner.provision(noSqlTarget('dynamodb'));
    await provisioner.provision(noSqlTarget('mongodb'));

    expect(dynamo.createInputs).toHaveLength(1);
    expect(dynamo.createInputs[0].TableName).toBe('products');
    expect(dynamo.createInputs[0].KeySchema).toEqual([{ AttributeName: 'id', KeyType: 'HASH' }]);
    expect(dynamo.createInputs[0].AttributeDefinitions).toEqual([{ AttributeName: 'id', AttributeType: 'S' }]);

    expect(mongo.database.createCalls).toEqual(['products']);
    const collection = mongo.database.collections.get('products');
    expect(collection).toBeDefined();

    const index = collection?.indexes.get('ux_products_id');
    expect(index).toBeDefined();
    expect(index?.keys).toEqual({ id: 1 });
    expect(index?.options.unique).toBe(true);
  });

  it('repite el aprovisionamiento sin duplicar estructuras', async () => {
    const sql = new SqlClientDouble();
    const dynamo = new DynamoDbClientDouble();
    const mongo = new MongoDbClientDouble();
    const provisioner = buildProvisioner(sql, dynamo, mongo);
    const mysql = sqlTarget('mysql');
    const dynamoTarget = noSqlTarget('dynamodb');
    const mongoTarget = noSqlTarget('mongodb');

    await provisioner.provision(mysql);
    await provisioner.provision(mysql);

    expect(sql.scripts).toHaveLength(2);
    for (const entry of sql.scripts) {
      expect(entry.script).toContain('CREATE TABLE IF NOT EXISTS');
    }

    await provisioner.provision(dynamoTarget);
    await provisioner.provision(dynamoTarget);
    expect(dynamo.createInputs).toHaveLength(1);

    await provisioner.provision(mongoTarget);
    await provisioner.provision(mongoTarget);
    expect(mongo.database.createCalls).toEqual(['products']);
    expect(mongo.database.collections.get('products')?.indexes.size).toBe(1);
  });
});