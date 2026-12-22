import { SqlProductService } from '../application/services/sql-product.service';
import type { SqlDialect } from '../domain/models/database.model';
import type { Product, ProductInput } from '../domain/models/product.model';
import type { ProductSqlStore } from '../domain/ports/product-sql.store';
import type { SqlClient } from '../infrastructure/sql/sql.client';
import { SqlProductRepository } from '../infrastructure/sql/sql-product.repository';

class InMemorySqlStore implements ProductSqlStore {
  private readonly products = new Map<string, Product>();
  private sequence = 0;
  writeAttempts = 0;

  async create(targetId: string, input: ProductInput): Promise<Product> {
    this.writeAttempts += 1;
    this.sequence += 1;

    const product: Product = {
      id: `sql-${this.sequence}`,
      targetId,
      name: input.name,
      price: input.price,
      stock: input.stock,
    };

    this.products.set(product.id, product);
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
    this.writeAttempts += 1;

    const current = this.products.get(productId);
    if (!current || current.targetId !== targetId) {
      return null;
    }

    const updated: Product = {
      id: productId,
      targetId,
      name: input.name,
      price: input.price,
      stock: input.stock,
    };

    this.products.set(productId, updated);
    return { ...updated };
  }

  async delete(targetId: string, productId: string): Promise<boolean> {
    this.writeAttempts += 1;

    const current = this.products.get(productId);
    if (!current || current.targetId !== targetId) {
      return false;
    }

    this.products.delete(productId);
    return true;
  }
}

interface SqlCall {
  readonly targetId: string;
  readonly statement: string;
  readonly parameters: readonly unknown[];
}

class SqlClientDouble {
  readonly calls: SqlCall[] = [];
  private readonly responses: unknown[] = [];

  enqueue(...responses: unknown[]): void {
    this.responses.push(...responses);
  }

  async query(
    targetId: string,
    statement: string,
    parameters: readonly unknown[] = [],
  ): Promise<unknown> {
    this.calls.push({
      targetId,
      statement,
      parameters: [...parameters],
    });

    if (this.responses.length === 0) {
      return { rows: [], affectedRows: 1, rowCount: 1 };
    }

    return this.responses.shift();
  }
}

describe('SqlProductService', () => {
  it('coordina el ciclo CRUD SQL', async () => {
    const store = new InMemorySqlStore();
    const service = new SqlProductService(store, 'mysql');

    const created = await service.create({
      name: 'Cuenta corriente',
      price: 100,
      stock: 5,
    });

    expect(created).toMatchObject({
      targetId: 'mysql',
      name: 'Cuenta corriente',
      price: 100,
      stock: 5,
    });
    expect(await service.findById(created.id)).toEqual(created);

    const updated = await service.update(created.id, {
      name: 'Cuenta corriente',
      price: 125.5,
      stock: 4,
    });

    expect(updated).toMatchObject({
      id: created.id,
      targetId: 'mysql',
      price: 125.5,
      stock: 4,
    });
    expect(await service.remove(created.id)).toBe(true);
    expect(await service.findById(created.id)).toBeNull();
  });

  it('rechaza productos SQL inválidos antes de persistir', async () => {
    const store = new InMemorySqlStore();
    const service = new SqlProductService(store, 'mysql');

    await expect(
      service.create({ name: '   ', price: 10, stock: 1 }),
    ).rejects.toThrow(/nombre/i);

    await expect(
      service.update('producto-1', { name: 'Producto', price: -1, stock: 1 }),
    ).rejects.toThrow(/precio/i);

    await expect(
      service.create({ name: 'Producto', price: 10, stock: 1.5 }),
    ).rejects.toThrow(/stock/i);

    expect(store.writeAttempts).toBe(0);
  });
});

describe('SqlProductRepository', () => {
  it('ejecuta DML parametrizado en los motores SQL', async () => {
    const dialects: readonly SqlDialect[] = ['mysql', 'postgresql', 'sqlserver'];

    for (const dialect of dialects) {
      const client = new SqlClientDouble();
      const repository = new SqlProductRepository(
        client as unknown as SqlClient,
        dialect,
      );
      const input: ProductInput = {
        name: 'Cuenta de ahorros',
        price: 99.9,
        stock: 7,
      };

      const created = await repository.create(dialect, input);

      expect(created.id).toEqual(expect.any(String));
      expect(created).toMatchObject({ targetId: dialect, ...input });

      client.enqueue({
        rows: [
          {
            id: created.id,
            name: input.name,
            price: '99.90',
            stock: '7',
          },
        ],
        rowCount: 1,
      });

      const found = await repository.findById(dialect, created.id);
      expect(found).toEqual({
        id: created.id,
        targetId: dialect,
        name: input.name,
        price: 99.9,
        stock: 7,
      });

      const changes: ProductInput = {
        name: 'Cuenta premium',
        price: 120.5,
        stock: 3,
      };

      client.enqueue(
        { rows: [], affectedRows: 1, rowCount: 1 },
        {
          rows: [
            {
              id: created.id,
              name: changes.name,
              price: changes.price,
              stock: changes.stock,
            },
          ],
          rowCount: 1,
        },
      );

      const updated = await repository.update(dialect, created.id, changes);
      expect(updated).toEqual({
        id: created.id,
        targetId: dialect,
        ...changes,
      });

      client.enqueue({ rows: [], affectedRows: 1, rowCount: 1 });
      expect(await repository.delete(dialect, created.id)).toBe(true);

      const insert = client.calls.find((call) =>
        /^INSERT/i.test(call.statement),
      )!;
      const select = client.calls.find((call) =>
        /^SELECT/i.test(call.statement),
      )!;
      const update = client.calls.find((call) =>
        /^UPDATE/i.test(call.statement),
      )!;
      const deletion = client.calls.find((call) =>
        /^DELETE/i.test(call.statement),
      )!;

      const placeholder =
        dialect === 'mysql' ? '?' : dialect === 'postgresql' ? '$1' : '@p1';

      expect(insert.statement).toContain('INSERT INTO products');
      expect(insert.statement).toContain(placeholder);
      expect(insert.statement).not.toContain(input.name);
      expect(insert.parameters).toEqual([
        created.id,
        input.name,
        input.price,
        input.stock,
      ]);

      expect(select.statement).toContain('FROM products');
      expect(select.statement).not.toContain(created.id);
      expect(select.parameters).toEqual([created.id]);

      expect(update.statement).toContain('UPDATE products');
      expect(update.statement).not.toContain(changes.name);
      expect(update.parameters).toEqual([
        changes.name,
        changes.price,
        changes.stock,
        created.id,
      ]);

      expect(deletion.statement).toContain('DELETE FROM products');
      expect(deletion.parameters).toEqual([created.id]);
      expect(client.calls.every((call) => call.targetId === dialect)).toBe(true);
    }
  });

  it('informa operaciones SQL sobre productos inexistentes', async () => {
    const dialects: readonly SqlDialect[] = ['mysql', 'postgresql', 'sqlserver'];
    const input: ProductInput = {
      name: 'Producto ausente',
      price: 10,
      stock: 1,
    };

    for (const dialect of dialects) {
      const client = new SqlClientDouble();
      const repository = new SqlProductRepository(
        client as unknown as SqlClient,
        dialect,
      );

      client.enqueue({ rows: [], rowCount: 0 });
      expect(await repository.findById(dialect, 'ausente')).toBeNull();

      client.enqueue({ rows: [], affectedRows: 0, rowCount: 0 });
      expect(await repository.update(dialect, 'ausente', input)).toBeNull();

      client.enqueue({ rows: [], affectedRows: 0, rowCount: 0 });
      expect(await repository.delete(dialect, 'ausente')).toBe(false);
    }
  });
});