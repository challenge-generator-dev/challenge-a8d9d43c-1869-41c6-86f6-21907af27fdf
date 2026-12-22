/**
 * Modelos internos del catalogo de productos.
 *
 * Estas interfaces son el contrato comun entre los servicios de aplicacion y
 * los adaptadores de persistencia. Deliberadamente no conocen decoradores,
 * drivers ni dialectos: una misma forma de producto viaja hacia MySQL,
 * PostgreSQL, SQL Server, DynamoDB o MongoDB sin acoplar el dominio a ellos.
 */
export interface Product {
  id: string;
  targetId: string;
  name: string;
  price: number;
  stock: number;
}

/**
 * Datos que el dominio acepta para crear o reemplazar un producto.
 * El identificador lo asigna la capa de aplicacion para que sea estable
 * entre motores relacionales y no relacionales.
 */
export interface ProductInput {
  name: string;
  price: number;
  stock: number;
}

/**
 * Construye una entidad consistente a partir de una entrada ya validada.
 * Se normaliza el nombre para que las comparaciones y las respuestas REST
 * no dependan de espacios accidentales enviados por el cliente.
 */
export function buildProduct(id: string, targetId: string, input: ProductInput): Product {
  return {
    id,
    targetId,
    name: input.name.trim(),
    price: input.price,
    stock: input.stock,
  };
}

/**
 * Extrae unicamente los campos modificables de un producto existente.
 * Resulta util para las operaciones de actualizacion y para el ciclo de
 * verificacion, que reutiliza los mismos valores en varios destinos.
 */
export function toProductInput(product: Product): ProductInput {
  return {
    name: product.name,
    price: product.price,
    stock: product.stock,
  };
}

/**
 * Valida las invariantes minimas del dominio antes de tocar infraestructura.
 * Lanzar un Error de dominio evita que un precio negativo o un stock fraccionario
 * llegue a convertirse en una restriccion propia de cada base de datos.
 */
export function assertValidProductInput(input: ProductInput): void {
  if (!input || typeof input.name !== 'string' || input.name.trim().length === 0) {
    throw new Error('Product name is required');
  }

  if (!Number.isFinite(input.price) || input.price < 0) {
    throw new Error('Product price must be a non-negative finite number');
  }

  if (!Number.isInteger(input.stock) || input.stock < 0) {
    throw new Error('Product stock must be a non-negative integer');
  }
}