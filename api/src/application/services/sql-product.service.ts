// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  BadRequestException,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import type { Product, ProductInput } from '../../domain/models/product.model';
import {
  PRODUCT_SQL_STORE,
  type ProductSqlStore,
} from '../../domain/ports/product-sql.store';

/**
 * Coordina los casos de uso relacionales sin conocer clientes ni dialectos.
 *
 * El adaptador concreto se resuelve mediante el puerto ProductSqlStore. La
 * validación vive aquí para que ningún motor reciba escrituras con productos
 * incompletos o valores fuera de las reglas del dominio.
 */
@Injectable()
export class SqlProductService {
  private readonly targetId: string;

  constructor(
    @Inject(PRODUCT_SQL_STORE) private readonly store: ProductSqlStore,
    @Optional()
    @Inject('SQL_PRODUCT_TARGET_ID')
    targetId?: string,
  ) {
    this.targetId = targetId && targetId.trim().length > 0 ? targetId.trim() : 'mysql';
  }

  async create(input: ProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: string, input: ProductInput): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<boolean> {
    throw new Error('TODO(reto): remove');
  }

  private validate(input: ProductInput): ProductInput {
    throw new Error('TODO(reto): validate');
  }
}