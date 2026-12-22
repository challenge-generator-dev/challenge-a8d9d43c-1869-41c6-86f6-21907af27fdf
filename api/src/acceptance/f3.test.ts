import { NoSqlEngine } from '../domain/models/database.model';
import { Product, ProductInput } from '../domain/models/product.model';
import { ProductNoSqlStore } from '../domain/ports/product-nosql.store';
import { NoSqlProductService } from '../application/services/nosql-product.service';
import { NoSqlProductRepository } from '../infrastructure/nosql/nosql-product.repository';
import { DynamoDbClient } from '../infrastructure/nosql/dynamodb.client';
import { MongoDbClient } from '../infrastructure/nosql/mongodb.client';

class InMemoryNoSqlStore implements ProductNoSqlStore {
  private readonly products = new Map<string, Product>();
  writeCount = 0;

  async create(targetId: string, input: ProductInput): Promise<Product> {
    const product: Product = {
      id: `nosql-${this.products.size + 1}`,
      targetId,
      name: input.name,
      price: input.price,
      stock: input.stock,
    };
    this.products.set(product.id, product);
    this.writeCount += 1;
    return { ...product };
  }

  async findById(targetId: string, productId: string): Promise<Product | null> {
    const product = this.products.get(productId);
    return product && product.targetId === targetId ? { ...product } : null;
  }

  async update(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    const current = this.products.get(productId);
    if (!current || current.targetId !== targetId) {
      return null;
    }
    const updated: Product = { ...current, ...input, targetId };
    this.products.set(productId, updated);
    this.writeCount += 1;
    return { ...updated };
  }

  async delete(targetId: string, productId: string): Promise<boolean> {
    const current = this.products.get(productId);
    if (!current || current.targetId !== targetId) {
      return false;
    }
    const deleted = this.products.delete(productId);
    if (deleted) {
      this.writeCount += 1;
    }
    return deleted;
  }
}

class DynamoDbClientDouble {
  readonly items = new Map<string, Record<string, unknown>>();
  readonly tableNames: string[] = [];
  private failureCommand?: string;

  failNext(commandName: string): void {
    this.failureCommand = commandName;
  }

  async send(
    _targetId: string,
    command: { input?: Record<string, unknown> },
  ): Promise<unknown> {
    const commandName = command.constructor?.name ?? '';
    if (this.failureCommand === commandName) {
      this.failureCommand = undefined;
      throw new Error('fallo DynamoDB');
    }

    const input = command.input ?? {};
    if (typeof input.TableName === 'string') {
      this.tableNames.push(input.TableName);
    }

    if (commandName === 'PutCommand') {
      const item = input.Item as Record<string, unknown>;
      this.items.set(String(item.id), { ...item });
      return {};
    }
    if (commandName === 'GetCommand') {
      const key = (input.Key ?? {}) as Record<string, unknown>;
      const item = this.items.get(String(key.id ?? ''));
      return item ? { Item: { ...item } } : {};
    }
    if (commandName === 'UpdateCommand') {
      const key = (input.Key ?? {}) as Record<string, unknown>;
      const id = String(key.id ?? '');
      const current = this.items.get(id);
      if (!current) {
        return {};
      }
      const values = (input.ExpressionAttributeValues ?? {}) as Record<string, unknown>;
      const updated = { ...current };
      for (const [token, value] of Object.entries(values)) {
        updated[token.replace(/^:/, '')] = value;
      }
      this.items.set(id, updated);
      return { Attributes: { ...updated } };
    }
    if (commandName === 'DeleteCommand') {
      const key = (input.Key ?? {}) as Record<string, unknown>;
      this.items.delete(String(key.id ?? ''));
      return {};
    }
    throw new Error(`Comando DynamoDB no soportado: ${commandName}`);
  }
}

class MongoDbClientDouble {
  readonly documents = new Map<string, Record<string, unknown>>();
  readonly collectionNames: string[] = [];
  private failureOperation?: string;

  failNext(operation: string): void {
    this.failureOperation = operation;
  }

  check(operation: string): void {
    if (this.failureOperation === operation) {
      this.failureOperation = undefined;
      throw new Error('fallo MongoDB');
    }
  }

  async getDatabase(_targetId: string): Promise<MongoDatabaseDouble> {
    return new MongoDatabaseDouble(this);
  }
}

class MongoDatabaseDouble {
  constructor(private readonly owner: MongoDbClientDouble) {}

  collection(name: string): MongoCollectionDouble {
    this.owner.collectionNames.push(name);
    return new MongoCollectionDouble(this.owner);
  }
}

class MongoCollectionDouble {
  constructor(private readonly owner: MongoDbClientDouble) {}

  async insertOne(document: Record<string, unknown>): Promise<unknown> {
    this.owner.check('insertOne');
    this.owner.documents.set(String(document.id), { ...document });
    return { acknowledged: true };
  }

  async findOne(filter: Record<string, unknown>): Promise<unknown> {
    this.owner.check('findOne');
    const document = this.owner.documents.get(String(filter.id ?? ''));
    return document ? { ...document } : null;
  }

  async updateOne(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
  ): Promise<unknown> {
    this.owner.check('updateOne');
    const id = String(filter.id ?? '');
    const current = this.owner.documents.get(id);
    if (!current) {
      return { acknowledged: true, matchedCount: 0, modifiedCount: 0 };
    }
    const changes = (update.$set ?? {}) as Record<string, unknown>;
    const updated = { ...current, ...changes };
    this.owner.documents.set(id, updated);
    return { acknowledged: true, matchedCount: 1, modifiedCount: 1 };
  }

  async deleteOne(filter: Record<string, unknown>): Promise<unknown> {
    this.owner.check('deleteOne');
    const deleted = this.owner.documents.delete(String(filter.id ?? ''));
    return { acknowledged: true, deletedCount: deleted ? 1 : 0 };
  }
}

describe('fase f3: operaciones CRUD NoSQL', () => {
  it('coordina el ciclo CRUD NoSQL', async () => {
    const store = new InMemoryNoSqlStore();
    const service = new NoSqlProductService(store, 'mongodb');

    const created = await service.create({
      name: 'Cuenta de ahorros',
      price: 25.5,
      stock: 8,
    });
    expect(created.targetId).toBe('mongodb');
    expect(created.id).toEqual(expect.any(String));

    const found = await service.findById(created.id);
    expect(found).toEqual(created);

    const updated = await service.update(created.id, {
      name: 'Cuenta premium',
      price: 40,
      stock: 5,
    });
    expect(updated).toEqual({ ...created, name: 'Cuenta premium', price: 40, stock: 5 });

    await expect(service.remove(created.id)).resolves.toBe(true);
    await expect(service.findById(created.id)).resolves.toBeNull();
  });

  it('rechaza productos NoSQL inválidos antes de persistir', async () => {
    const store = new InMemoryNoSqlStore();
    const service = new NoSqlProductService(store, 'dynamodb');

    await expect(
      service.create({ name: '   ', price: 10, stock: 1 }),
    ).rejects.toThrow(/nombre/);
    await expect(
      service.create({ name: 'Producto', price: 10, stock: -1 }),
    ).rejects.toThrow(/stock/);
    await expect(
      service.update('producto-1', { name: '', price: 10, stock: 1 }),
    ).rejects.toThrow(/nombre/);

    expect(store.writeCount).toBe(0);
  });

  it('ejecuta CRUD en DynamoDB y MongoDB', async () => {
    const engines: readonly NoSqlEngine[] = ['dynamodb', 'mongodb'];

    for (const engine of engines) {
      const dynamo = new DynamoDbClientDouble();
      const mongo = new MongoDbClientDouble();
      const repository = new NoSqlProductRepository(
        dynamo as unknown as DynamoDbClient,
        mongo as unknown as MongoDbClient,
        engine,
      );

      const created = await repository.create({
        name: 'Credito digital',
        price: 1200.5,
        stock: 4,
      });
      expect(created).toMatchObject({
        targetId: engine,
        name: 'Credito digital',
        price: 1200.5,
        stock: 4,
      });
      expect(created.id).toEqual(expect.any(String));

      const found = await repository.findById(created.id);
      expect(found).toEqual(created);

      const updated = await repository.update(created.id, {
        name: 'Credito actualizado',
        price: 1500,
        stock: 3,
      });
      expect(updated).toEqual({
        ...created,
        name: 'Credito actualizado',
        price: 1500,
        stock: 3,
      });

      await expect(repository.remove(created.id)).resolves.toBe(true);
      await expect(repository.findById(created.id)).resolves.toBeNull();

      if (engine === 'dynamodb') {
        expect(dynamo.tableNames).toContain('products');
      } else {
        expect(mongo.collectionNames).toContain('products');
      }
    }
  });

  it('distingue productos NoSQL ausentes de fallos del cliente', async () => {
    const engines: readonly NoSqlEngine[] = ['dynamodb', 'mongodb'];
    const validInput: ProductInput = { name: 'Producto', price: 10, stock: 2 };

    for (const engine of engines) {
      const dynamo = new DynamoDbClientDouble();
      const mongo = new MongoDbClientDouble();
      const repository = new NoSqlProductRepository(
        dynamo as unknown as DynamoDbClient,
        mongo as unknown as MongoDbClient,
        engine,
      );

      await expect(repository.findById('ausente')).resolves.toBeNull();
      await expect(repository.update('ausente', validInput)).resolves.toBeNull();
      await expect(repository.remove('ausente')).resolves.toBe(false);

      if (engine === 'dynamodb') {
        dynamo.failNext('GetCommand');
        await expect(repository.findById('fallido')).rejects.toThrow('fallo DynamoDB');
        dynamo.failNext('GetCommand');
        await expect(repository.update('fallido', validInput)).rejects.toThrow('fallo DynamoDB');
        dynamo.failNext('GetCommand');
        await expect(repository.remove('fallido')).rejects.toThrow('fallo DynamoDB');
      } else {
        mongo.failNext('findOne');
        await expect(repository.findById('fallido')).rejects.toThrow('fallo MongoDB');
        mongo.failNext('findOne');
        await expect(repository.update('fallido', validInput)).rejects.toThrow('fallo MongoDB');
        mongo.failNext('findOne');
        await expect(repository.remove('fallido')).rejects.toThrow('fallo MongoDB');
      }
    }
  });
});