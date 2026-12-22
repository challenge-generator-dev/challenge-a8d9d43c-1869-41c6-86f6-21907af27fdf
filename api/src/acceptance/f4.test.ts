import {
  CrudOperation,
  VerificationReport,
  VerificationTarget,
} from '../domain/models/verification.model';
import { Product, ProductInput } from '../domain/models/product.model';
import { ProductNoSqlStore } from '../domain/ports/product-nosql.store';
import { ProductSqlStore } from '../domain/ports/product-sql.store';
import { CrudVerificationService } from '../application/services/crud-verification.service';

class InMemoryProductStore implements ProductSqlStore, ProductNoSqlStore {
  private readonly productsByTarget = new Map<string, Map<string, Product>>();
  private readonly failingUpdates = new Set<string>();
  private sequence = 0;

  failUpdatesFor(targetId: string): void {
    this.failingUpdates.add(targetId);
  }

  async create(targetId: string, input: ProductInput): Promise<Product> {
    const product: Product = {
      id: `${targetId}-${++this.sequence}`,
      targetId,
      name: input.name,
      price: input.price,
      stock: input.stock,
    };
    this.bucket(targetId).set(product.id, product);
    return { ...product };
  }

  async findById(targetId: string, productId: string): Promise<Product | null> {
    const product = this.bucket(targetId).get(productId);
    return product ? { ...product } : null;
  }

  async update(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    if (this.failingUpdates.has(targetId)) {
      throw new Error(`Fallo controlado en update de ${targetId}`);
    }
    const bucket = this.bucket(targetId);
    const current = bucket.get(productId);
    if (!current) {
      return null;
    }
    const updated: Product = { ...current, ...input };
    bucket.set(productId, updated);
    return { ...updated };
  }

  async delete(targetId: string, productId: string): Promise<boolean> {
    return this.bucket(targetId).delete(productId);
  }

  totalProducts(): number {
    let total = 0;
    for (const bucket of this.productsByTarget.values()) {
      total += bucket.size;
    }
    return total;
  }

  private bucket(targetId: string): Map<string, Product> {
    let bucket = this.productsByTarget.get(targetId);
    if (!bucket) {
      bucket = new Map<string, Product>();
      this.productsByTarget.set(targetId, bucket);
    }
    return bucket;
  }
}

function verificationTargets(): VerificationTarget[] {
  return [
    { id: 'mysql', engine: 'mysql', kind: 'sql' },
    { id: 'postgresql', engine: 'postgresql', kind: 'sql' },
    { id: 'sqlserver', engine: 'sqlserver', kind: 'sql' },
    { id: 'dynamodb', engine: 'dynamodb', kind: 'nosql' },
    { id: 'mongodb', engine: 'mongodb', kind: 'nosql' },
  ];
}

function operationsOf(report: VerificationReport, targetId: string): CrudOperation[] {
  return report.results
    .filter((result) => result.targetId === targetId)
    .map((result) => result.operation as CrudOperation)
    .sort();
}

describe('CrudVerificationService', () => {
  it('valida el ciclo CRUD en SQL y NoSQL', async () => {
    const store = new InMemoryProductStore();
    const service = new CrudVerificationService(store, store);
    const targets = verificationTargets();

    const report = await service.verify(targets);

    expect(report.successful).toBe(true);
    expect(report.targets).toEqual(targets);
    expect(report.results).toHaveLength(targets.length * 4);
    for (const target of targets) {
      expect(operationsOf(report, target.id)).toEqual([
        'create',
        'delete',
        'read',
        'update',
      ]);
      expect(
        report.results
          .filter((result) => result.targetId === target.id)
          .every((result) => result.success),
      ).toBe(true);
    }
    expect(store.totalProducts()).toBe(0);
  });

  it('detecta y reporta una operación CRUD fallida', async () => {
    const store = new InMemoryProductStore();
    store.failUpdatesFor('postgresql');
    const service = new CrudVerificationService(store, store);
    const targets = verificationTargets();

    const report = await service.verify(targets);

    const failed = report.results.find(
      (result) =>
        result.targetId === 'postgresql' && result.operation === 'update',
    );
    expect(failed).toBeDefined();
    expect(failed?.success).toBe(false);
    expect(failed?.detail).toContain('Fallo controlado en update de postgresql');

    const otherResults = report.results.filter(
      (result) => result.targetId !== 'postgresql',
    );
    expect(otherResults).toHaveLength(16);
    expect(otherResults.every((result) => result.success)).toBe(true);
    expect(new Set(otherResults.map((result) => result.targetId))).toEqual(
      new Set(['mysql', 'sqlserver', 'dynamodb', 'mongodb']),
    );
    expect(report.successful).toBe(false);
    expect(store.totalProducts()).toBe(0);
  });
});