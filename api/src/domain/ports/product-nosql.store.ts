import { Product, ProductInput } from '../models/product.model';

/**
 * Token de inyeccion del puerto NoSQL.
 *
 * El servicio de aplicacion usa esta abstraccion para ejecutar el mismo caso
 * de uso sobre DynamoDB o MongoDB. Las credenciales, los clientes del SDK y
 * los nombres fisicos de tablas o colecciones quedan fuera del dominio.
 */
export const PRODUCT_NOSQL_STORE = 'PRODUCT_NOSQL_STORE';

/**
 * Puerto de persistencia para motores NoSQL.
 *
 * La semantica replica la del puerto SQL para que la verificacion CRUD pueda
 * recorrer todos los destinos de forma uniforme: create devuelve la entidad
 * almacenada, findById distingue el vacio con null, update informa ausencia
 * con null y delete devuelve si realmente elimino un elemento.
 */
export interface ProductNoSqlStore {
  create(targetId: string, input: ProductInput): Promise<Product>;

  findById(targetId: string, productId: string): Promise<Product | null>;

  update(targetId: string, productId: string, input: ProductInput): Promise<Product | null>;

  delete(targetId: string, productId: string): Promise<boolean>;
}

/**
 * Alias equivalentes para mantener compatibilidad de nombres entre los
 * adaptadores y los servicios sin introducir una segunda abstraccion.
 */
export type NoSqlProductStore = ProductNoSqlStore;

export type ProductNosqlStore = ProductNoSqlStore;