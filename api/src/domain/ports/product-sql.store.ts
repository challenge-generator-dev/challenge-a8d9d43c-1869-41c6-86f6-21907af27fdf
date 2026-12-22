import { Product, ProductInput } from '../models/product.model';

/**
 * Token de inyeccion del puerto relacional.
 *
 * Los servicios de aplicacion dependen de este simbolo y de la interfaz,
 * nunca de mysql2, pg o mssql. Eso permite sustituir el adaptador real por
 * un doble en memoria durante las pruebas de la fase de validacion.
 */
export const PRODUCT_SQL_STORE = 'PRODUCT_SQL_STORE';

/**
 * Puerto de persistencia para MySQL, PostgreSQL y SQL Server.
 *
 * Todas las operaciones reciben primero el destino resuelto por la lista
 * blanca. Las implementaciones deben parametrizar los valores, comprobar las
 * filas afectadas y devolver null/false cuando el producto no existe, en vez
 * de convertir una ausencia esperada en una excepcion de infraestructura.
 */
export interface ProductSqlStore {
  create(targetId: string, input: ProductInput): Promise<Product>;

  findById(targetId: string, productId: string): Promise<Product | null>;

  update(targetId: string, productId: string, input: ProductInput): Promise<Product | null>;

  delete(targetId: string, productId: string): Promise<boolean>;
}

/**
 * Alias de lectura para los modulos que prefieren nombrar primero la familia
 * de persistencia. Se mantiene el mismo contrato para no duplicar puertos.
 */
export type SqlProductStore = ProductSqlStore;

export type ProductSQLStore = ProductSqlStore;