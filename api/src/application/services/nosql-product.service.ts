// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  BadRequestException,
  Inject,
  Injectable,
  Optional,
} from '@nestjs/common';
import { Product, ProductInput } from '../../domain/models/product.model';
import {
  PRODUCT_NOSQL_STORE,
  ProductNoSqlStore,
} from '../../domain/ports/product-nosql.store';

/**
 * Coordina los casos de uso CRUD sobre el puerto NoSQL.
 *
 * El servicio aplica las reglas de Product antes de invocar al puerto y no
 * importa clientes de DynamoDB ni de MongoDB. El destino se fija al construir
 * el caso de uso, por lo que el mismo servicio puede reutilizarse para cada
 * motor sin exponer credenciales ni detalles de infraestructura.
 */
@Injectable()
export class NoSqlProductService {
  private readonly targetId: string;

  constructor(
    @Inject(PRODUCT_NOSQL_STORE) private readonly store: ProductNoSqlStore,
    @Optional()
    @Inject('NOSQL_PRODUCT_TARGET_ID')
    targetId?: string,
  ) {
    this.targetId =
      typeof targetId === 'string' && targetId.trim().length > 0
        ? targetId.trim()
        : 'dynamodb';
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