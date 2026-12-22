/**
 * Vocabulario compartido para describir los motores soportados por el reto.
 *
 * Los identificadores de destino son una lista cerrada: el cliente nunca
 * puede enviar un nombre de tabla, un host o un dialecto arbitrario. La
 * configuracion concreta se resuelve en la capa de infraestructura a partir
 * de estos tipos.
 */
export type SqlDialect = 'mysql' | 'postgresql' | 'sqlserver';

export type NoSqlEngine = 'dynamodb' | 'mongodb';

export type DatabaseEngine = SqlDialect | NoSqlEngine;

export type DatabaseTargetId = DatabaseEngine;

export type DatabaseKind = 'sql' | 'nosql';

export type DatabaseResourceKind = 'table' | 'collection';

/**
 * Plan repetible para dejar listo el recurso donde se guardan productos.
 * Las sentencias son declarativas: los adaptadores deciden como ejecutarlas
 * o como comprobar previamente que el recurso ya existe.
 */
export interface ProvisioningPlan {
  resourceKind: DatabaseResourceKind;
  resourceName: string;
  description: string;
  statements: readonly string[];
}

/**
 * Alias del plan de aprovisionamiento usado por el SchemaProvisioner.
 * Describe la misma estructura que ProvisioningPlan para no duplicar el modelo.
 */
export type SchemaPlan = ProvisioningPlan;

/**
 * Destino publicado por el catalogo. Los campos dialect y noSqlEngine son
 * opcionales porque solo aplican a la familia correspondiente, pero ambos
 * se conservan en un unico tipo para simplificar la verificacion CRUD.
 */
export interface DatabaseTarget {
  id: DatabaseTargetId;
  engine: DatabaseEngine;
  kind: DatabaseKind;
  label: string;
  dialect?: SqlDialect;
  noSqlEngine?: NoSqlEngine;
  provisioning: ProvisioningPlan;
}

export interface SqlDatabaseTarget extends DatabaseTarget {
  kind: 'sql';
  dialect: SqlDialect;
  noSqlEngine?: never;
}

export interface NoSqlDatabaseTarget extends DatabaseTarget {
  kind: 'nosql';
  noSqlEngine: NoSqlEngine;
  dialect?: never;
}

/**
 * Guardas de tipo usadas por los adaptadores para reducir el catalogo sin
 * recurrir a casts. Si el destino no pertenece a la familia esperada, el
 * consumidor puede fallar con un mensaje de configuracion claro.
 */
export function isSqlDatabaseTarget(target: DatabaseTarget): target is SqlDatabaseTarget {
  return target.kind === 'sql' && target.dialect !== undefined;
}

export function isNoSqlDatabaseTarget(target: DatabaseTarget): target is NoSqlDatabaseTarget {
  return target.kind === 'nosql' && target.noSqlEngine !== undefined;
}