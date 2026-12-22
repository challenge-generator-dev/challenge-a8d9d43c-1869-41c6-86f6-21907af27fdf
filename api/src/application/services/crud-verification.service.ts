// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Inject, Injectable } from '@nestjs/common';
import { Product } from '../../domain/models/product.model';
import { ProductInput } from '../../domain/models/product.model';
import {
  CrudOperation,
  VerificationReport,
  VerificationResult,
  VerificationTarget,
} from '../../domain/models/verification.model';
import {
  PRODUCT_NOSQL_STORE,
  ProductNoSqlStore,
} from '../../domain/ports/product-nosql.store';
import {
  PRODUCT_SQL_STORE,
  ProductSqlStore,
} from '../../domain/ports/product-sql.store';

type VerificationStore = ProductSqlStore | ProductNoSqlStore;

/**
 * Ejecuta un producto desechable por cada destino y convierte cada resultado
 * en una entrada independiente. Un fallo de infraestructura se captura en la
 * operación que lo originó para que los demás motores sigan siendo verificados.
 */
@Injectable()
export class CrudVerificationService {
  constructor(
    @Inject(PRODUCT_SQL_STORE) private readonly sqlStore: ProductSqlStore,
    @Inject(PRODUCT_NOSQL_STORE) private readonly noSqlStore: ProductNoSqlStore,
  ) {}

  async verify(targets: VerificationTarget[]): Promise<VerificationReport> {
    throw new Error('TODO(reto): verify');
  }

  async runCycle(
    target: VerificationTarget,
    store: VerificationStore,
  ): Promise<VerificationResult[]> {
    throw new Error('TODO(reto): runCycle');
  }

  private storeFor(target: VerificationTarget): VerificationStore {
    throw new Error('TODO(reto): storeFor');
  }

  private async capture(
    operation: CrudOperation,
    targetId: string,
    action: () => Promise<string>,
  ): Promise<VerificationResult> {
    throw new Error('TODO(reto): capture');
  }

  private failedCycle(
    target: VerificationTarget,
    error: unknown,
  ): VerificationResult[] {
    throw new Error('TODO(reto): failedCycle');
  }

  private skipped(
    targetId: string,
    operation: Exclude<CrudOperation, 'create'>,
  ): VerificationResult {
    throw new Error('TODO(reto): skipped');
  }

  private errorDetail(
    operation: CrudOperation,
    targetId: string,
    error: unknown,
  ): string {
    throw new Error('TODO(reto): errorDetail');
  }
}