# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/infrastructure/schema/schema-provisioner.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/services/sql-product.service.ts` — La pieza p2 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/sql/sql-product.repository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/services/nosql-product.service.ts` — La pieza p4 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/nosql/nosql-product.repository.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/application/services/crud-verification.service.ts` — La pieza p6 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/presentation/http/verification.controller.ts` — absorbida: fuga de la pieza p6
- `client/src/features/verification/CrudVerificationPanel.tsx` — La pieza p7 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB, MongoDB, MySQL, PostgreSQL, SQL Server |
| `client` | `client/` | chapter, support | client | React | - |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB, MongoDB, MySQL, PostgreSQL, SQL Server |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
3. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `POST /api/products`
  - `GET /api/products/{id}?targetId={targetId}`
  - `PUT /api/products/{id}`
  - `DELETE /api/products/{id}?targetId={targetId}`
  - `GET /api/verification`
- `client` expone http (api: http://localhost:3000):
  - `GET /api/verification`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2

### Brecha de conocimiento
Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

### Reto
- Tema: Construye operaciones CRUD en Bases de Datos SQL y NoSQL
- Seniority: trainee-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD en bases de datos SQL y NoSQL
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del entorno y creación de la estructura de datos — objetivo: Establecer el entorno de desarrollo y crear la estructura básica de las bases de datos. — entregable (NO resolver): Aprovisionador ejecutable e idempotente de la estructura de products, acompañado de las pruebas que comprueban sus definiciones para los cinco motores.
- Fase 2: Implementación de operaciones CRUD en bases de datos SQL — objetivo: Implementar operaciones de creación, lectura, actualización y eliminación en bases de datos SQL. — entregable (NO resolver): Código fuente que implementa las operaciones CRUD en bases de datos SQL.
- Fase 3: Implementación de operaciones CRUD en bases de datos NoSQL — objetivo: Implementar operaciones de creación, lectura, actualización y eliminación en bases de datos NoSQL. — entregable (NO resolver): Código fuente que implementa las operaciones CRUD en bases de datos NoSQL.
- Fase 4: Pruebas y validación de las operaciones CRUD — objetivo: Realizar pruebas unitarias y de integración para validar las operaciones CRUD implementadas. — entregable (NO resolver): Servicio de verificación CRUD, consola de validación y suite que combina pruebas aisladas con integración local y reporta resultados por motor y operación.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1195.0",
    "@aws-sdk/lib-dynamodb": "3.1195.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "mongodb": "8.0.0",
    "mssql": "12.8.9",
    "mysql2": "3.27.0",
    "pg": "8.23.1",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/domain/models/product.model.ts ===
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

// === ARCHIVO: api/src/domain/models/database.model.ts ===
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

// === ARCHIVO: api/src/domain/models/verification.model.ts ===
/**
 * Contratos del ciclo de verificacion CRUD.
 *
 * El reporte se mantiene libre de detalles de infraestructura: cada resultado
 * indica que destino se ejercito, que operacion se intento, si fue exitosa y
 * cuanto tardo. Los controladores pueden serializarlo directamente como JSON.
 */
export type CrudOperation = 'create' | 'read' | 'update' | 'delete';

export const CRUD_OPERATIONS: readonly CrudOperation[] = ['create', 'read', 'update', 'delete'];

export interface VerificationTarget {
  id: string;
  engine: string;
  kind: string;
}

export interface VerificationResult {
  targetId: string;
  operation: string;
  success: boolean;
  detail: string;
  durationMs: number;
}

export interface VerificationReport {
  generatedAt: string;
  successful: boolean;
  targets: VerificationTarget[];
  results: VerificationResult[];
}

/**
 * Construye un reporte coherente a partir de resultados parciales.
 * Un reporte sin resultados no se considera exitoso: la verificacion debe
 * demostrar al menos una operacion antes de afirmar que el sistema funciona.
 */
export function buildVerificationReport(
  targets: VerificationTarget[],
  results: VerificationResult[],
  generatedAt: string = new Date().toISOString(),
): VerificationReport {
  return {
    generatedAt,
    successful: isVerificationSuccessful(results),
    targets,
    results,
  };
}

export function isVerificationSuccessful(results: VerificationResult[]): boolean {
  return results.length > 0 && results.every((result) => result.success);
}

/**
 * Fabrica un resultado uniforme y evita duraciones negativas cuando un reloj
 * del sistema se ajusta durante la ejecucion de una operacion.
 */
export function createVerificationResult(
  targetId: string,
  operation: CrudOperation,
  success: boolean,
  detail: string,
  startedAt: number,
): VerificationResult {
  return {
    targetId,
    operation,
    success,
    detail,
    durationMs: Math.max(0, Date.now() - startedAt),
  };
}

// === ARCHIVO: api/src/domain/ports/product-sql.store.ts ===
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

// === ARCHIVO: api/src/domain/ports/product-nosql.store.ts ===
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

// === ARCHIVO: api/src/config/database.config.ts ===
import {
  DatabaseEngine,
  DatabaseKind,
  DatabaseTarget,
  DatabaseTargetId,
  NoSqlEngine,
  ProvisioningPlan,
  SqlDialect,
} from '../domain/models/database.model';

/**
 * Catalogo cerrado de destinos. El orden tambien se usa para presentar el
 * reporte de verificacion: primero los motores SQL y despues los NoSQL.
 */
const SQL_PLANS: Record<SqlDialect, ProvisioningPlan> = {
  mysql: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para MySQL con clave primaria sobre id.',
    statements: [
      'CREATE TABLE IF NOT EXISTS products (id VARCHAR(64) NOT NULL, name VARCHAR(200) NOT NULL, price DECIMAL(18,2) NOT NULL, stock INT NOT NULL, PRIMARY KEY (id)) ENGINE=InnoDB',
    ],
  },
  postgresql: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para PostgreSQL con clave primaria sobre id.',
    statements: [
      'CREATE TABLE IF NOT EXISTS products (id VARCHAR(64) PRIMARY KEY, name VARCHAR(200) NOT NULL, price NUMERIC(18,2) NOT NULL, stock INTEGER NOT NULL)',
    ],
  },
  sqlserver: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para SQL Server con comprobacion previa en el catalogo del sistema.',
    statements: [
      "IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'products') BEGIN CREATE TABLE products (id NVARCHAR(64) NOT NULL PRIMARY KEY, name NVARCHAR(200) NOT NULL, price DECIMAL(18,2) NOT NULL, stock INT NOT NULL) END",
    ],
  },
};

const NOSQL_PLANS: Record<NoSqlEngine, ProvisioningPlan> = {
  dynamodb: {
    resourceKind: 'table',
    resourceName: 'products',
    description: 'Tabla products para DynamoDB con id como clave de particion.',
    statements: [
      'CreateTable products: partition key id (String), billing mode PAY_PER_REQUEST, only if the table does not exist',
    ],
  },
  mongodb: {
    resourceKind: 'collection',
    resourceName: 'products',
    description: 'Coleccion products para MongoDB con indice unico sobre id.',
    statements: [
      'db.products.createIndex({ id: 1 }, { unique: true, name: "products_id_unique" })',
    ],
  },
};

export const DATABASE_TARGETS: readonly DatabaseTarget[] = [
  {
    id: 'mysql',
    engine: 'mysql',
    kind: 'sql',
    label: 'MySQL',
    dialect: 'mysql',
    provisioning: SQL_PLANS.mysql,
  },
  {
    id: 'postgresql',
    engine: 'postgresql',
    kind: 'sql',
    label: 'PostgreSQL',
    dialect: 'postgresql',
    provisioning: SQL_PLANS.postgresql,
  },
  {
    id: 'sqlserver',
    engine: 'sqlserver',
    kind: 'sql',
    label: 'SQL Server',
    dialect: 'sqlserver',
    provisioning: SQL_PLANS.sqlserver,
  },
  {
    id: 'dynamodb',
    engine: 'dynamodb',
    kind: 'nosql',
    label: 'Amazon DynamoDB',
    noSqlEngine: 'dynamodb',
    provisioning: NOSQL_PLANS.dynamodb,
  },
  {
    id: 'mongodb',
    engine: 'mongodb',
    kind: 'nosql',
    label: 'MongoDB',
    noSqlEngine: 'mongodb',
    provisioning: NOSQL_PLANS.mongodb,
  },
];

export const DATABASE_TARGET_CATALOG = DATABASE_TARGETS;

export const SQL_TARGET_IDS: readonly SqlDialect[] = ['mysql', 'postgresql', 'sqlserver'];

export const NOSQL_TARGET_IDS: readonly NoSqlEngine[] = ['dynamodb', 'mongodb'];

export interface SqlConnectionConfig {
  targetId: SqlDialect;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export interface DynamoDbConnectionConfig {
  targetId: 'dynamodb';
  region: string;
  tableName: string;
  endpoint?: string;
  credentials?: {
    accessKeyId: string;
    secretAccessKey: string;
  };
}

export interface MongoDbConnectionConfig {
  targetId: 'mongodb';
  uri: string;
  database: string;
  collection: string;
}

export type DatabaseConnectionConfig =
  | SqlConnectionConfig
  | DynamoDbConnectionConfig
  | MongoDbConnectionConfig;

export type SqlConnectionSettings = SqlConnectionConfig;
export type DynamoDbConnectionSettings = DynamoDbConnectionConfig;
export type MongoDbConnectionSettings = MongoDbConnectionConfig;

function readEnv(name: string, fallback = ''): string {
  const value = process.env[name];
  return value === undefined || value === '' ? fallback : value;
}

function readPort(name: string, fallback: number): number {
  const raw = readEnv(name);
  if (raw === '') {
    return fallback;
  }

  const parsed = Number(raw);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

/**
 * Resuelve un destino exclusivamente contra la lista blanca. Cualquier valor
 * fuera del catalogo se rechaza antes de construir cadenas de conexion.
 */
export function resolveDatabaseTarget(targetId: string): DatabaseTarget {
  const normalized = typeof targetId === 'string' ? targetId.trim().toLowerCase() : '';
  const target = DATABASE_TARGETS.find((candidate) => candidate.id === normalized);

  if (!target) {
    throw new Error(`Unknown database target: ${String(targetId)}`);
  }

  return target;
}

export function findDatabaseTarget(targetId: string): DatabaseTarget | undefined {
  const normalized = typeof targetId === 'string' ? targetId.trim().toLowerCase() : '';
  return DATABASE_TARGETS.find((candidate) => candidate.id === normalized);
}

export function isDatabaseTargetId(value: string): value is DatabaseTargetId {
  return findDatabaseTarget(value) !== undefined;
}

export function listDatabaseTargets(): DatabaseTarget[] {
  return [...DATABASE_TARGETS];
}

export function listSqlTargets(): DatabaseTarget[] {
  return DATABASE_TARGETS.filter((target) => target.kind === 'sql');
}

export function listNoSqlTargets(): DatabaseTarget[] {
  return DATABASE_TARGETS.filter((target) => target.kind === 'nosql');
}

/**
 * Lee la configuracion relacional solo cuando el adaptador la solicita.
 * Los valores por defecto permiten desarrollo local sin hacer obligatorio
 * un archivo de entorno; las credenciales reales siempre provienen de env.
 */
export function getSqlConnectionConfig(targetId: string): SqlConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.kind !== 'sql' || !target.dialect) {
    throw new Error(`Database target ${target.id} is not a SQL target`);
  }

  switch (target.dialect) {
    case 'mysql':
      return {
        targetId: 'mysql',
        host: readEnv('MYSQL_HOST', 'localhost'),
        port: readPort('MYSQL_PORT', 3306),
        user: readEnv('MYSQL_USER', 'root'),
        password: readEnv('MYSQL_PASSWORD'),
        database: readEnv('MYSQL_DATABASE', 'app'),
      };
    case 'postgresql':
      return {
        targetId: 'postgresql',
        host: readEnv('POSTGRES_HOST', 'localhost'),
        port: readPort('POSTGRES_PORT', 5432),
        user: readEnv('POSTGRES_USER', 'postgres'),
        password: readEnv('POSTGRES_PASSWORD'),
        database: readEnv('POSTGRES_DATABASE', 'app'),
      };
    case 'sqlserver':
      return {
        targetId: 'sqlserver',
        host: readEnv('SQLSERVER_HOST', 'localhost'),
        port: readPort('SQLSERVER_PORT', 1433),
        user: readEnv('SQLSERVER_USER', 'sa'),
        password: readEnv('SQLSERVER_PASSWORD'),
        database: readEnv('SQLSERVER_DATABASE', 'master'),
      };
  }
}

export function getDynamoDbConnectionConfig(targetId = 'dynamodb'): DynamoDbConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.id !== 'dynamodb') {
    throw new Error(`Database target ${target.id} is not DynamoDB`);
  }

  const accessKeyId = readEnv('AWS_ACCESS_KEY_ID');
  const secretAccessKey = readEnv('AWS_SECRET_ACCESS_KEY');
  const endpoint = readEnv('DYNAMODB_ENDPOINT');

  return {
    targetId: 'dynamodb',
    region: readEnv('DYNAMODB_REGION', readEnv('AWS_REGION', 'us-east-1')),
    tableName: readEnv('DYNAMODB_TABLE', 'products'),
    endpoint: endpoint === '' ? undefined : endpoint,
    credentials:
      accessKeyId !== '' && secretAccessKey !== ''
        ? { accessKeyId, secretAccessKey }
        : undefined,
  };
}

export function getMongoDbConnectionConfig(targetId = 'mongodb'): MongoDbConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.id !== 'mongodb') {
    throw new Error(`Database target ${target.id} is not MongoDB`);
  }

  return {
    targetId: 'mongodb',
    uri: readEnv('MONGODB_URI', 'mongodb://localhost:27017'),
    database: readEnv('MONGODB_DATABASE', 'app'),
    collection: readEnv('MONGODB_COLLECTION', 'products'),
  };
}

export function getDatabaseConnectionConfig(targetId: string): DatabaseConnectionConfig {
  const target = resolveDatabaseTarget(targetId);

  if (target.kind === 'sql') {
    return getSqlConnectionConfig(target.id);
  }

  return target.id === 'dynamodb'
    ? getDynamoDbConnectionConfig(target.id)
    : getMongoDbConnectionConfig(target.id);
}

/**
 * Alias de compatibilidad para los adaptadores, que pueden nombrar la
 * configuracion como "settings" sin duplicar la logica de lectura de entorno.
 */
export const getSqlConnectionSettings = getSqlConnectionConfig;
export const getDynamoDbConnectionSettings = getDynamoDbConnectionConfig;
export const getMongoDbConnectionSettings = getMongoDbConnectionConfig;
export const getDatabaseTarget = resolveDatabaseTarget;
export const getTargetById = resolveDatabaseTarget;
export const getDatabaseTargets = listDatabaseTargets;

export type { DatabaseEngine, DatabaseKind, DatabaseTarget, DatabaseTargetId, NoSqlEngine, SqlDialect };

// === ARCHIVO: api/src/infrastructure/schema/schema-provisioner.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@nestjs/common';
import {
  DatabaseTarget,
  SchemaPlan,
  SqlDialect,
} from '../../domain/models/database.model';
import { SqlClient } from '../sql/sql.client';
import { DynamoDbClient } from '../nosql/dynamodb.client';
import { MongoDbClient } from '../nosql/mongodb.client';

type SchemaPlanResult<T> = T & SchemaPlan;

type ClientMethod = (...args: unknown[]) => unknown;

interface BoundClientMethod {
  readonly name: string;
  readonly invoke: ClientMethod;
}

export interface SqlSchemaDefinition {
  readonly engine: SqlDialect;
  readonly resourceKind: 'table';
  readonly resourceName: string;
  readonly statements: readonly string[];
  readonly ddl: string;
}

export interface DynamoDbTableDefinition {
  readonly TableName: string;
  readonly KeySchema: readonly {
    readonly AttributeName: 'id';
    readonly KeyType: 'HASH';
  }[];
  readonly AttributeDefinitions: readonly {
    readonly AttributeName: 'id';
    readonly AttributeType: 'S';
  }[];
  readonly BillingMode: 'PAY_PER_REQUEST';
}

export interface DynamoDbSchemaDefinition extends DynamoDbTableDefinition {
  readonly engine: 'dynamodb';
  readonly resourceKind: 'table';
  readonly resourceName: string;
  readonly tableName: string;
  readonly keyAttribute: 'id';
  readonly partitionKey: {
    readonly name: 'id';
    readonly type: 'S';
  };
  readonly keySchema: DynamoDbTableDefinition['KeySchema'];
  readonly attributeDefinitions: DynamoDbTableDefinition['AttributeDefinitions'];
}

export interface MongoIndexDefinition {
  readonly name: string;
  readonly keys: Readonly<Record<string, 1>>;
  readonly options: {
    readonly name: string;
    readonly unique: true;
  };
}

export interface MongoDbSchemaDefinition {
  readonly engine: 'mongodb';
  readonly resourceKind: 'collection';
  readonly resourceName: string;
  readonly collectionName: string;
  readonly idAttribute: 'id';
  readonly indexes: readonly MongoIndexDefinition[];
  readonly validator: {
    readonly $jsonSchema: {
      readonly bsonType: 'object';
      readonly required: readonly string[];
      readonly properties: Readonly<
        Record<string, { readonly bsonType: string | readonly string[] }>
      >;
    };
  };
}

export type NoSqlSchemaDefinition =
  | DynamoDbSchemaDefinition
  | MongoDbSchemaDefinition;

@Injectable()
export class SchemaProvisioner {
  private readonly provisionedResources = new Set<string>();

  constructor(
    private readonly sqlClient: SqlClient,
    private readonly dynamoDbClient: DynamoDbClient,
    private readonly mongoDbClient: MongoDbClient,
  ) {}

  async provision(target: DatabaseTarget): Promise<void> {
    throw new Error('TODO(reto): provision');
  }

  sqlDefinition(
    target: DatabaseTarget,
  ): SchemaPlanResult<SqlSchemaDefinition> {
    throw new Error('TODO(reto): sqlDefinition');
  }

  noSqlDefinition(
    target: DatabaseTarget,
  ): SchemaPlanResult<NoSqlSchemaDefinition> {
    throw new Error('TODO(reto): noSqlDefinition');
  }

  private sqlStatementFor(
    dialect: SqlDialect,
    resourceName: string,
  ): string {
    throw new Error('TODO(reto): sqlStatementFor');
  }

  private async executeSqlPlan(
    dialect: SqlDialect,
    statements: readonly string[],
  ): Promise<void> {
    throw new Error('TODO(reto): executeSqlPlan');
  }

  private async invokeSqlStatement(
    method: BoundClientMethod,
    dialect: SqlDialect,
    statement: string,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeSqlStatement');
  }

  private async resolveSqlConnectionMethod(
    client: object,
    dialect: SqlDialect,
  ): Promise<BoundClientMethod | undefined> {
    const provider = this.findMethod(client, [
      'getConnection',
      'connectionFor',
      'getPool',
    ]);

    if (!provider) {
      return undefined;
    }

    const connection = await provider.invoke(dialect);

    if (!this.isObject(connection)) {
      return undefined;
    }

    return this.findMethod(connection, ['execute', 'query', 'run']);
  }

  private async provisionDynamoDb(
    plan: DynamoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): provisionDynamoDb');
  }

  private async dynamoTableExists(
    client: object,
    tableName: string,
  ): Promise<boolean> {
    const existsMethod = this.findMethod(client, [
      'tableExists',
      'hasTable',
    ]);

    if (existsMethod) {
      return this.readExistsResult(await existsMethod.invoke(tableName));
    }

    const describeMethod = this.findMethod(client, ['describeTable']);

    if (!describeMethod) {
      return false;
    }

    try {
      const result =
        describeMethod.invoke.length >= 2
          ? await describeMethod.invoke(tableName, { TableName: tableName })
          : await describeMethod.invoke(tableName);

      if (this.isRecord(result)) {
        return result.Table !== undefined || result.exists === true;
      }

      return result === true;
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return false;
      }
      throw error;
    }
  }

  private async invokeDynamoDefinition(
    method: BoundClientMethod,
    plan: DynamoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeDynamoDefinition');
  }

  private async provisionMongoDb(
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): provisionMongoDb');
  }

  private async mongoCollectionExists(
    client: object,
    collectionName: string,
  ): Promise<boolean> {
    const existsMethod = this.findMethod(client, [
      'collectionExists',
      'hasCollection',
    ]);

    if (!existsMethod) {
      return false;
    }

    return this.readExistsResult(await existsMethod.invoke(collectionName));
  }

  private async invokeMongoCollectionDefinition(
    method: BoundClientMethod,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeMongoCollectionDefinition');
  }

  private async invokeMongoCreateCollection(
    method: BoundClientMethod,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    throw new Error('TODO(reto): invokeMongoCreateCollection');
  }

  private async ensureMongoIndexes(
    client: object,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    const bulkMethod = this.findMethod(client, ['createIndexes']);

    if (bulkMethod) {
      if (bulkMethod.invoke.length === 1) {
        await bulkMethod.invoke(plan.indexes);
      } else {
        await bulkMethod.invoke(plan.collectionName, plan.indexes);
      }
      return;
    }

    const createIndexMethod = this.findMethod(client, ['createIndex']);

    if (!createIndexMethod) {
      return;
    }

    for (const index of plan.indexes) {
      try {
        if (createIndexMethod.invoke.length >= 3) {
          await createIndexMethod.invoke(
            plan.collectionName,
            index.keys,
            index.options,
          );
        } else if (createIndexMethod.invoke.length === 2) {
          await createIndexMethod.invoke(plan.collectionName, index);
        } else if (createIndexMethod.invoke.length === 1) {
          await createIndexMethod.invoke(index);
        } else {
          await createIndexMethod.invoke(
            plan.collectionName,
            index.keys,
            index.options,
          );
        }
      } catch (error) {
        if (!this.isAlreadyExistsError(error)) {
          throw error;
        }
      }
    }
  }

  private async resolveMongoCollection(
    client: object,
    collectionName: string,
  ): Promise<object | undefined> {
    const provider = this.findMethod(client, ['getCollection', 'collection']);

    if (!provider) {
      return undefined;
    }

    const collection = await provider.invoke(collectionName);
    return this.isObject(collection) ? collection : undefined;
  }

  private async ensureIndexesOnCollection(
    collection: object,
    plan: MongoDbSchemaDefinition,
  ): Promise<void> {
    const createIndexMethod = this.findMethod(collection, ['createI

// === ARCHIVO: api/src/application/services/sql-product.service.ts ===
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

// === ARCHIVO: api/src/infrastructure/sql/sql-product.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'node:crypto';
import { Injectable, Optional } from '@nestjs/common';
import type { SqlDialect } from '../../domain/models/database.model';
import type { Product, ProductInput } from '../../domain/models/product.model';
import type { ProductSqlStore } from '../../domain/ports/product-sql.store';
import type { SqlClient } from './sql.client';

interface SqlStatementResult {
  readonly rows: ReadonlyArray<Record<string, unknown>>;
  readonly affectedRows: number;
}

type SqlExecutor = (
  targetId: string,
  statement: string,
  parameters: readonly unknown[],
) => Promise<unknown>;

/**
 * Adaptador SQL de ProductSqlStore.
 *
 * Los identificadores de tabla y columna son constantes del adaptador; todo
 * valor recibido desde el dominio viaja como parámetro. La forma del
 * resultado se normaliza para admitir clientes que devuelven filas directas,
 * resultados de mysql2, pg o mssql, y clientes propios ya normalizados.
 */
@Injectable()
export class SqlProductRepository implements ProductSqlStore {
  constructor(
    private readonly sqlClient: SqlClient,
    @Optional() private readonly dialect?: SqlDialect,
  ) {}

  async create(targetId: string, input: ProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(targetId: string, productId: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async delete(targetId: string, productId: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }

  private resolveDialect(targetId: string): SqlDialect {
    throw new Error('TODO(reto): resolveDialect');
  }

  private placeholderFor(dialect: SqlDialect, position: number): string {
    throw new Error('TODO(reto): placeholderFor');
  }

  private placeholders(dialect: SqlDialect, count: number): string {
    throw new Error('TODO(reto): placeholders');
  }

  private async executeStatement(
    targetId: string,
    statement: string,
    parameters: readonly unknown[],
  ): Promise<SqlStatementResult> {
    throw new Error('TODO(reto): executeStatement');
  }

  private normalizeResult(rawResult: unknown): SqlStatementResult {
    throw new Error('TODO(reto): normalizeResult');
  }

  private unwrapDriverResult(rawResult: unknown): unknown {
    throw new Error('TODO(reto): unwrapDriverResult');
  }

  private mapRow(
    row: Record<string, unknown>,
    targetId: string,
  ): Product | null {
    throw new Error('TODO(reto): mapRow');
  }

  private readValue(
    row: Record<string, unknown>,
    keys: readonly string[],
  ): unknown {
    throw new Error('TODO(reto): readValue');
  }

  private toNumber(value: unknown): number | undefined {
    throw new Error('TODO(reto): toNumber');
  }

  private firstArray(...values: unknown[]): unknown[] | undefined {
    throw new Error('TODO(reto): firstArray');
  }

  private firstNumber(...values: unknown[]): number | undefined {
    throw new Error('TODO(reto): firstNumber');
  }

  private asRows(
    values: readonly unknown[],
  ): Array<Record<string, unknown>> {
    throw new Error('TODO(reto): asRows');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: api/src/application/services/nosql-product.service.ts ===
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

// === ARCHIVO: api/src/infrastructure/nosql/nosql-product.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { Inject, Injectable, Optional } from '@nestjs/common';
import {
  DeleteCommand,
  GetCommand,
  PutCommand,
} from '@aws-sdk/lib-dynamodb';
import { NoSqlEngine } from '../../domain/models/database.model';
import { Product, ProductInput } from '../../domain/models/product.model';
import { ProductNoSqlStore } from '../../domain/ports/product-nosql.store';
import { DynamoDbClient } from './dynamodb.client';
import { MongoDbClient } from './mongodb.client';

interface DynamoDbClientPort {
  send(targetId: string, command: unknown): Promise<unknown>;
}

interface MongoDbClientPort {
  getDatabase(targetId: string): Promise<MongoDatabasePort>;
}

interface MongoDatabasePort {
  collection(name: string): unknown;
}

interface MongoCollectionPort {
  insertOne(document: Record<string, unknown>): Promise<unknown>;
  findOne(filter: Record<string, unknown>): Promise<unknown>;
  updateOne?(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
  ): Promise<unknown>;
  replaceOne?(
    filter: Record<string, unknown>,
    replacement: Record<string, unknown>,
  ): Promise<unknown>;
  findOneAndUpdate?(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
    options: Record<string, unknown>,
  ): Promise<unknown>;
  deleteOne?(filter: Record<string, unknown>): Promise<unknown>;
  findOneAndDelete?(
    filter: Record<string, unknown>,
    options: Record<string, unknown>,
  ): Promise<unknown>;
}

type NoSqlRepositoryTarget =
  | NoSqlEngine
  | string
  | { targetId?: string; engine?: NoSqlEngine };

/**
 * Adaptador de persistencia documental y clave-valor.
 *
 * Resuelve el motor a partir del destino de cada operación. DynamoDB usa la
 * tabla products con id como clave y MongoDB usa la colección products con id
 * como identificador único. Los errores de los clientes se propagan; solo la
 * ausencia comprobada de un elemento se traduce a null o false.
 */
@Injectable()
export class NoSqlProductRepository implements ProductNoSqlStore {
  private static readonly RESOURCE_NAME = 'products';

  private readonly configuredTargetId: string;
  private readonly configuredEngine?: NoSqlEngine;

  constructor(
    private readonly dynamoDbClient: DynamoDbClient,
    private readonly mongoDbClient: MongoDbClient,
    @Optional()
    @Inject('NOSQL_PRODUCT_TARGET_ID')
    targetOrEngine?: NoSqlRepositoryTarget,
  ) {
    this.configuredTargetId = NoSqlProductRepository.readTargetId(targetOrEngine);
    this.configuredEngine = NoSqlProductRepository.readConfiguredEngine(targetOrEngine);
  }

  async create(input: ProductInput): Promise<Product>;
  async create(targetId: string, input: ProductInput): Promise<Product>;
  async create(
    inputOrTargetId: ProductInput | string,
    maybeInput?: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null>;
  async findById(targetId: string, productId: string): Promise<Product | null>;
  async findById(
    idOrTargetId: string,
    maybeProductId?: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(id: string, input: ProductInput): Promise<Product | null>;
  async update(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null>;
  async update(
    idOrTargetId: string,
    inputOrProductId: ProductInput | string,
    maybeInput?: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<boolean>;
  async remove(targetId: string, productId: string): Promise<boolean>;
  async remove(idOrTargetId: string, maybeProductId?: string): Promise<boolean> {
    throw new Error('TODO(reto): remove');
  }

  async delete(productId: string): Promise<boolean>;
  async delete(targetId: string, productId: string): Promise<boolean>;
  async delete(idOrTargetId: string, maybeProductId?: string): Promise<boolean> {
    throw new Error('TODO(reto): delete');
  }

  private async createInDynamo(
    targetId: string,
    input: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): createInDynamo');
  }

  private async findInDynamo(
    targetId: string,
    productId: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findInDynamo');
  }

  private async updateInDynamo(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): updateInDynamo');
  }

  private async deleteInDynamo(
    targetId: string,
    productId: string,
  ): Promise<boolean> {
    throw new Error('TODO(reto): deleteInDynamo');
  }

  private async createInMongo(
    targetId: string,
    input: ProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): createInMongo');
  }

  private async findInMongo(
    targetId: string,
    productId: string,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): findInMongo');
  }

  private async updateInMongo(
    targetId: string,
    productId: string,
    input: ProductInput,
  ): Promise<Product | null> {
    throw new Error('TODO(reto): updateInMongo');
  }

  private async deleteInMongo(
    targetId: string,
    productId: string,
  ): Promise<boolean> {
    throw new Error('TODO(reto): deleteInMongo');
  }

  private get dynamo(): DynamoDbClientPort {
    return this.dynamoDbClient as unknown as DynamoDbClientPort;
  }

  private get mongo(): MongoDbClientPort {
    return this.mongoDbClient as unknown as MongoDbClientPort;
  }

  private async mongoCollection(targetId: string): Promise<MongoCollectionPort> {
    throw new Error('TODO(reto): mongoCollection');
  }

  private resolveCreateInvocation(
    inputOrTargetId: ProductInput | string,
    maybeInput?: ProductInput,
  ): { targetId: string; input: ProductInput } {
    if (typeof inputOrTargetId === 'string') {
      if (!maybeInput) {
        throw new Error('La entrada del producto es obligatoria');
      }
      return {
        targetId: this.canonicalTargetId(inputOrTargetId),
        input: maybeInput,
      };
    }
    return { targetId: this.configuredTargetId, input: inputOrTargetId };
  }

  private resolveUpdateInvocation(
    idOrTargetId: string,
    inputOrProductId: ProductInput | string,
    maybeInput?: ProductInput,
  ): { targetId: string; productId: string; input: ProductInput } {
    if (typeof inputOrProductId === 'string') {
      if (!maybeInput) {
        throw new Error('La entrada del producto es obligatoria');
      }
      return {
        targetId: this.canonicalTargetId(idOrTargetId),
        productId: inputOrProductId,
        input: maybeInput,
      };
    }
    return {
      targetId: this.configuredTargetId,
      productId: idOrTargetId,
      input: inputOrProductId,
    };
  }

  private engineFor(targetId: string): NoSqlEngine {
    throw new Error('TODO(reto): engineFor');
  }

  private canonicalTargetId(targetId: string): string {
    throw new Error('TODO(reto): canonicalTargetId');
  }

  private static readTargetId(value?: NoSqlRepositoryTarget): string {
    if (typeof value === 'string' && value.trim().length > 0) {
      const normalized = value.trim().toLowerCase();
      if (normalized === 'mongodb' || normalized === 'mongo') {
        return 'mongodb';
      }
      if (normalized === 'dynamodb' || normalized === 'dynamo') {
        return 'dynamodb';
      }
      return value.trim();
    }
    if (value && typeof value === 'object') {
      return NoSqlProductRepository.readTargetId(
        value.targetId ?? value.engine ?? 'dynamodb',
      );
    }
    return 'dynamodb';
  }

  private static readConfiguredEngine(
    value?: NoSqlRepositoryTarget,
  ): NoSqlEngine | undefined {
    if (value && typeof value === 'object' && value.engine) {
      return value.engine;
    }
    const targetId =
      typeof value === 'string'
        ? value
        : value && typeof value === 'object'
          ? value.targetId
          : undefined;
    return NoSqlProductRepository.detectEngine(targetId);
  }

  private static detectEngine(value?: string): NoSqlEngine | undefined {
    if (!value) {
      return undefined;
    }
    const normalized = value.trim().toLowerCase();
    if (normalized.includes('mongo')) {
      return 'mongodb';
    }
    if (normalized.includes('dynamo')) {
      return 'dynamodb';
    }
    return undefined;
  }

  private readDynamoItem(response: unknown): Record<string, unknown> | null {
    throw new Error('TODO(reto): readDynamoItem');
  }

  private toProduct(
    value: unknown,
    targetId: string,
    fallbackId: string,
  ): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private wasNoMatch(result: unknown): boolean {
    throw new Error('TODO(reto): wasNoMatch');
  }

  private isMissingWriteResult(result: unknown): boolean {
    throw new Error('TODO(reto): isMissingWriteResult');
  }

  private asString(value: unknown): string | undefined {
    throw new Error('TODO(reto): asString');
  }

  private asNumber(value: unknown): number | undefined {
    throw new Error('TODO(reto): asNumber');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }
}

// === ARCHIVO: api/src/application/services/crud-verification.service.ts ===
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

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import { DatabaseTarget, NoSqlEngine, SqlDialect } from '../domain/models/database.model';
import { DynamoDbClient } from '../infrastructure/nosql/dynamodb.client';
import { MongoDbClient } from '../infrastructure/nosql/mongodb.client';
import { SchemaProvisioner } from '../infrastructure/schema/schema-provisioner';
import { SqlClient } from '../infrastructure/sql/sql.client';

class SqlClientDouble {
  readonly scripts: Array<{ targetId: string; script: string }> = [];

  async executeScript(targetId: string, script: string): Promise<void> {
    this.scripts.push({ targetId, script });
  }
}

class DynamoDbClientDouble {
  readonly tables = new Set<string>();
  readonly createInputs: Array<Record<string, unknown>> = [];

  async send(targetId: string, command: { input: Record<string, unknown> }): Promise<unknown> {
    if (targetId !== 'dynamodb') {
      throw new Error(`Destino DynamoDB inesperado: ${targetId}`);
    }

    const commandName = command.constructor.name;
    const tableName = String(command.input.TableName);

    if (commandName === 'DescribeTableCommand') {
      if (!this.tables.has(tableName)) {
        const error = new Error(`La tabla ${tableName} no existe`);
        error.name = 'ResourceNotFoundException';
        throw error;
      }
      return { Table: { TableName: tableName, TableStatus: 'ACTIVE' } };
    }

    if (commandName === 'CreateTableCommand') {
      if (this.tables.has(tableName)) {
        const error = new Error(`La tabla ${tableName} ya existe`);
        error.name = 'ResourceInUseException';
        throw error;
      }
      this.createInputs.push(command.input);
      this.tables.add(tableName);
      return { TableDescription: { TableName: tableName } };
    }

    throw new Error(`Comando no soportado por el doble: ${commandName}`);
  }
}

class MongoCollectionDouble {
  readonly indexes = new Map<string, { keys: Record<string, number>; options: Record<string, unknown> }>();

  async createIndex(keys: Record<string, number>, options: Record<string, unknown>): Promise<string> {
    const name = String(options.name);
    this.indexes.set(name, { keys, options });
    return name;
  }
}

class MongoDatabaseDouble {
  readonly collections = new Map<string, MongoCollectionDouble>();
  readonly createCalls: string[] = [];

  listCollections(filter: { name?: string }): { toArray: () => Promise<Array<{ name: string }>> } {
    const names = Array.from(this.collections.keys()).filter(
      (name) => filter.name === undefined || filter.name === name,
    );
    return {
      toArray: async () => names.map((name) => ({ name })),
    };
  }

  async createCollection(name: string): Promise<void> {
    this.createCalls.push(name);
    if (!this.collections.has(name)) {
      this.collections.set(name, new MongoCollectionDouble());
    }
  }

  collection(name: string): MongoCollectionDouble {
    if (!this.collections.has(name)) {
      this.collections.set(name, new MongoCollectionDouble());
    }
    return this.collections.get(name) as MongoCollectionDouble;
  }
}

class MongoDbClientDouble {
  readonly database = new MongoDatabaseDouble();

  async getDatabase(targetId: string): Promise<MongoDatabaseDouble> {
    if (targetId !== 'mongodb') {
      throw new Error(`Destino MongoDB inesperado: ${targetId}`);
    }
    return this.database;
  }
}

function sqlTarget(dialect: SqlDialect): DatabaseTarget {
  return {
    id: dialect,
    engine: dialect,
    kind: 'sql',
    label: dialect,
    dialect,
    provisioning: {
      resourceKind: 'table',
      resourceName: 'products',
      description: 'Tabla de productos',
      statements: [],
    },
  };
}

function noSqlTarget(engine: NoSqlEngine): DatabaseTarget {
  return {
    id: engine,
    engine,
    kind: 'nosql',
    label: engine,
    noSqlEngine: engine,
    provisioning: {
      resourceKind: engine === 'dynamodb' ? 'table' : 'collection',
      resourceName: 'products',
      description: 'Estructura de productos',
      statements: [],
    },
  };
}

function buildProvisioner(
  sql: SqlClientDouble,
  dynamo: DynamoDbClientDouble,
  mongo: MongoDbClientDouble,
): SchemaProvisioner {
  return new SchemaProvisioner(
    sql as unknown as SqlClient,
    dynamo as unknown as DynamoDbClient,
    mongo as unknown as MongoDbClient,
  );
}

describe('SchemaProvisioner', () => {
  it('crea la estructura SQL en los tres motores', async () => {
    const sql = new SqlClientDouble();
    const provisioner = buildProvisioner(sql, new DynamoDbClientDouble(), new MongoDbClientDouble());

    await provisioner.provision(sqlTarget('mysql'));
    await provisioner.provision(sqlTarget('postgresql'));
    await provisioner.provision(sqlTarget('sqlserver'));

    expect(sql.scripts.map((entry) => entry.targetId)).toEqual(['mysql', 'postgresql', 'sqlserver']);

    const mysql = sql.scripts[0].script;
    expect(mysql).toContain('CREATE TABLE IF NOT EXISTS');
    expect(mysql).toContain('`id`');
    expect(mysql).toContain('`name`');
    expect(mysql).toContain('`price`');
    expect(mysql).toContain('`stock`');
    expect(mysql).toContain('PRIMARY KEY');
    expect(mysql).toContain('ENGINE=InnoDB');

    const postgresql = sql.scripts[1].script;
    expect(postgresql).toContain('CREATE TABLE IF NOT EXISTS');
    expect(postgresql).toContain('"id"');
    expect(postgresql).toContain('"name"');
    expect(postgresql).toContain('NUMERIC(18,2)');
    expect(postgresql).toContain('INTEGER');
    expect(postgresql).not.toContain('`');

    const sqlServer = sql.scripts[2].script;
    expect(sqlServer).toContain('IF OBJECT_ID');
    expect(sqlServer).toContain('[id]');
    expect(sqlServer).toContain('[name]');
    expect(sqlServer).toContain('[price]');
    expect(sqlServer).toContain('[stock]');
    expect(sqlServer).toContain('NVARCHAR');
    expect(sqlServer).toContain('PRIMARY KEY');
  });

  it('crea la estructura NoSQL en DynamoDB y MongoDB', async () => {
    const dynamo = new DynamoDbClientDouble();
    const mongo = new MongoDbClientDouble();
    const provisioner = buildProvisioner(new SqlClientDouble(), dynamo, mongo);

    await provisioner.provision(noSqlTarget('dynamodb'));
    await provisioner.provision(noSqlTarget('mongodb'));

    expect(dynamo.createInputs).toHaveLength(1);
    expect(dynamo.createInputs[0].TableName).toBe('products');
    expect(dynamo.createInputs[0].KeySchema).toEqual([{ AttributeName: 'id', KeyType: 'HASH' }]);
    expect(dynamo.createInputs[0].AttributeDefinitions).toEqual([{ AttributeName: 'id', AttributeType: 'S' }]);

    expect(mongo.database.createCalls).toEqual(['products']);
    const collection = mongo.database.collections.get('products');
    expect(collection).toBeDefined();

    const index = collection?.indexes.get('ux_products_id');
    expect(index).toBeDefined();
    expect(index?.keys).toEqual({ id: 1 });
    expect(index?.options.unique).toBe(true);
  });

  it('repite el aprovisionamiento sin duplicar estructuras', async () => {
    const sql = new SqlClientDouble();
    const dynamo = new DynamoDbClientDouble();
    const mongo = new MongoDbClientDouble();
    const provisioner = buildProvisioner(sql, dynamo, mongo);
    const mysql = sqlTarget('mysql');
    const dynamoTarget = noSqlTarget('dynamodb');
    const mongoTarget = noSqlTarget('mongodb');

    await provisioner.provision(mysql);
    await provisioner.provision(mysql);

    expect(sql.scripts).toHaveLength(2);
    for (const entry of sql.scripts) {
      expect(entry.script).toContain('CREATE TABLE IF NOT EXISTS');
    }

    await provisioner.provision(dynamoTarget);
    await provisioner.provision(dynamoTarget);
    expect(dynamo.createInputs).toHaveLength(1);

    await provisioner.provision(mongoTarget);
    await provisioner.provision(mongoTarget);
    expect(mongo.database.createCalls).toEqual(['products']);
    expect(mongo.database.collections.get('products')?.indexes.size).toBe(1);
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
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

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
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

// === ARCHIVO: api/src/acceptance/f4.test.ts ===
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

// === ARCHIVO: api/src/infrastructure/sql/sql.client.ts ===
import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { createPool, Pool as MySqlPool, PoolConnection as MySqlConnection } from 'mysql2/promise';
import { Pool as PgPool, PoolClient as PgPoolClient } from 'pg';
import * as mssql from 'mssql';
import { getSqlConnectionConfig } from '../../config/database.config';
import type { SqlConnectionConfig } from '../../config/database.config';
import type { SqlDialect } from '../../domain/models/database.model';

type SqlParameters = readonly unknown[];

type SqlStatementExecutor = (
  statement: string,
  parameters?: SqlParameters,
) => Promise<unknown>;

/**
 * Cliente SQL unificado para los tres motores del reto.
 *
 * La resolucion de conexiones es perezosa: no se abre ningun pool al arrancar
 * la aplicacion. Cada dialecto se resuelve desde la lista blanca y las
 * credenciales se leen de variables de entorno en el primer uso.
 */
@Injectable()
export class SqlClient implements OnModuleDestroy {
  private readonly logger = new Logger(SqlClient.name);
  private mysqlPool?: MySqlPool;
  private postgresPool?: PgPool;
  private sqlServerPool?: mssql.ConnectionPool;
  private sqlServerConnecting?: Promise<mssql.ConnectionPool>;

  async query(targetId: string, statement: string, parameters?: SqlParameters): Promise<unknown>;
  async query(statement: string, parameters?: SqlParameters, targetId?: string): Promise<unknown>;
  async query(
    targetOrStatement: string,
    statementOrParameters?: string | SqlParameters,
    parametersOrTarget?: SqlParameters | string,
  ): Promise<unknown> {
    const call = this.normalizeCall(targetOrStatement, statementOrParameters, parametersOrTarget);
    return this.dispatch(this.resolveDialect(call.targetId), call.statement, call.parameters);
  }

  async execute(targetId: string, statement: string, parameters?: SqlParameters): Promise<unknown>;
  async execute(statement: string, parameters?: SqlParameters, targetId?: string): Promise<unknown>;
  async execute(
    targetOrStatement: string,
    statementOrParameters?: string | SqlParameters,
    parametersOrTarget?: SqlParameters | string,
  ): Promise<unknown> {
    const call = this.normalizeCall(targetOrStatement, statementOrParameters, parametersOrTarget);
    return this.dispatch(this.resolveDialect(call.targetId), call.statement, call.parameters);
  }

  async executeOn(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  async queryOn(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  async run(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  async executeSql(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  async executeStatement(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  async querySql(targetId: string, statement: string, parameters: SqlParameters = []): Promise<unknown> {
    return this.dispatch(this.resolveDialect(targetId), statement, parameters);
  }

  /**
   * Ejecuta trabajo sobre una conexion dedicada y garantiza su liberacion.
   * El callback recibe un ejecutor ya enlazado a esa conexion.
   */
  async withConnection<T>(targetId: string, work: (execute: SqlStatementExecutor) => Promise<T>): Promise<T> {
    const dialect = this.resolveDialect(targetId);

    if (dialect === 'mysql') {
      const pool = await this.getMySqlPool();
      const connection = await pool.getConnection();
      try {
        return await work((statement, parameters) =>
          connection.execute(statement, this.normalizeParameters(parameters)),
        );
      } finally {
        connection.release();
      }
    }

    if (dialect === 'postgresql') {
      const pool = await this.getPostgresPool();
      const connection: PgPoolClient = await pool.connect();
      try {
        return await work((statement, parameters) =>
          connection.query(statement, this.normalizeParameters(parameters)),
        );
      } finally {
        connection.release();
      }
    }

    const pool = await this.getSqlServerPool();
    return work((statement, parameters) => {
      const request = pool.request();
      this.bindSqlServerParameters(request, statement, this.normalizeParameters(parameters));
      return request.query(statement);
    });
  }

  async release(): Promise<void> {
    await this.close();
  }

  async close(): Promise<void> {
    const pending: Array<Promise<unknown>> = [];

    if (this.mysqlPool) {
      const pool = this.mysqlPool;
      this.mysqlPool = undefined;
      pending.push(pool.end());
    }

    if (this.postgresPool) {
      const pool = this.postgresPool;
      this.postgresPool = undefined;
      pending.push(pool.end());
    }

    if (this.sqlServerPool) {
      const pool = this.sqlServerPool;
      this.sqlServerPool = undefined;
      pending.push(pool.close());
    }

    this.sqlServerConnecting = undefined;
    await Promise.allSettled(pending);
  }

  async onModuleDestroy(): Promise<void> {
    await this.close();
  }

  private normalizeCall(
    targetOrStatement: string,
    statementOrParameters?: string | SqlParameters,
    parametersOrTarget?: SqlParameters | string,
  ): { targetId?: string; statement: string; parameters: SqlParameters } {
    if (typeof statementOrParameters === 'string') {
      return {
        targetId: targetOrStatement,
        statement: statementOrParameters,
        parameters: Array.isArray(parametersOrTarget) ? parametersOrTarget : [],
      };
    }

    return {
      targetId: typeof parametersOrTarget === 'string' ? parametersOrTarget : undefined,
      statement: targetOrStatement,
      parameters: Array.isArray(statementOrParameters) ? statementOrParameters : [],
    };
  }

  private async dispatch(dialect: SqlDialect, statement: string, parameters: SqlParameters): Promise<unknown> {
    const sql = (statement ?? '').trim();
    if (sql.length === 0) {
      throw new Error('La sentencia SQL no puede estar vacia');
    }

    const values = this.normalizeParameters(parameters);
    if (dialect === 'postgresql') {
      return this.executePostgres(sql, values);
    }
    if (dialect === 'sqlserver') {
      return this.executeSqlServer(sql, values);
    }
    return this.executeMySql(sql, values);
  }

  private async executeMySql(statement: string, parameters: unknown[]): Promise<unknown> {
    const pool = await this.getMySqlPool();
    return pool.execute(statement, parameters);
  }

  private async executePostgres(statement: string, parameters: unknown[]): Promise<unknown> {
    const pool = await this.getPostgresPool();
    return pool.query(statement, parameters);
  }

  private async executeSqlServer(statement: string, parameters: unknown[]): Promise<unknown> {
    const pool = await this.getSqlServerPool();
    const request = pool.request();
    this.bindSqlServerParameters(request, statement, parameters);
    return request.query(statement);
  }

  private async getMySqlPool(): Promise<MySqlPool> {
    if (this.mysqlPool) {
      return this.mysqlPool;
    }

    const config = this.resolveConfig('mysql');
    this.mysqlPool = createPool({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      database: config.database,
      waitForConnections: true,
      connectionLimit: this.readIntEnv('MYSQL_POOL_SIZE', 10),
      queueLimit: 0,
      decimalNumbers: true,
    });
    return this.mysqlPool;
  }

  private async getPostgresPool(): Promise<PgPool> {
    if (this.postgresPool) {
      return this.postgresPool;
    }

    const config = this.resolveConfig('postgresql');
    const pool = new PgPool({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
      database: config.database,
      max: this.readIntEnv('PG_POOL_SIZE', 10),
      idleTimeoutMillis: this.readIntEnv('PG_IDLE_TIMEOUT_MS', 30000),
      connectionTimeoutMillis: this.readIntEnv('PG_CONNECT_TIMEOUT_MS', 5000),
    });

    pool.on('error', (error: Error) => {
      this.logger.warn('Error en una conexion inactiva de PostgreSQL: ' + error.message);
    });

    this.postgresPool = pool;
    return pool;
  }

  private async getSqlServerPool(): Promise<mssql.ConnectionPool> {
    if (this.sqlServerPool && this.sqlServerPool.connected) {
      return this.sqlServerPool;
    }

    if (!this.sqlServerConnecting) {
      const config = this.resolveConfig('sqlserver');
      const pool = new mssql.ConnectionPool({
        server: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: config.database,
        options: {
          encrypt: this.readBooleanEnv('SQLSERVER_ENCRYPT', false),
          trustServerCertificate: this.readBooleanEnv('SQLSERVER_TRUST_SERVER_CERTIFICATE', true),
          enableArithAbort: true,
        },
        pool: {
          max: this.readIntEnv('SQLSERVER_POOL_SIZE', 10),
          min: 0,
          idleTimeoutMillis: this.readIntEnv('SQLSERVER_IDLE_TIMEOUT_MS', 30000),
        },
      });

      const connecting = pool.connect().then((connected) => {
        this.sqlServerPool = connected;
        return connected;
      });

      this.sqlServerConnecting = connecting.catch((error: unknown) => {
        this.sqlServerConnecting = undefined;
        this.sqlServerPool = undefined;
        throw error;
      });
    }

    return this.sqlServerConnecting;
  }

  private bindSqlServerParameters(request: mssql.Request, statement: string, parameters: SqlParameters): void {
    const names = this.extractSqlServerParameterNames(statement);
    const limit = Math.min(parameters.length, names.length);

    for (let index = 0; index < limit; index += 1) {
      const value = parameters[index];
      request.input(names[index], value === undefined ? null : value);
    }
  }

  private extractSqlServerParameterNames(statement: string): string[] {
    const names: string[] = [];
    const seen = new Set<string>();
    const pattern = /(?<!@)@([A-Za-z_][A-Za-z0-9_]*)/g;
    let match: RegExpExecArray | null = pattern.exec(statement);

    while (match !== null) {
      const name = match[1];
      if (!seen.has(name)) {
        seen.add(name);
        names.push(name);
      }
      match = pattern.exec(statement);
    }

    return names;
  }

  private resolveDialect(targetId?: string): SqlDialect {
    const fallback = this.readEnv('DB_ENGINE', this.readEnv('DB_DIALECT', 'mysql'));
    const candidate = (targetId && targetId.trim().length > 0 ? targetId : fallback).trim().toLowerCase();

    if (candidate === 'postgresql' || candidate === 'postgres' || candidate === 'pg') {
      return 'postgresql';
    }
    if (
      candidate === 'sqlserver' ||
      candidate === 'mssql' ||
      candidate === 'sql-server' ||
      candidate === 'sql_server'
    ) {
      return 'sqlserver';
    }
    return 'mysql';
  }

  private resolveConfig(dialect: SqlDialect): SqlConnectionConfig {
    try {
      return getSqlConnectionConfig(dialect);
    } catch (error) {
      this.logger.warn('Configuracion de ' + dialect + ' invalida; se aplican valores locales por defecto');
      return this.fallbackConfig(dialect);
    }
  }

  private fallbackConfig(dialect: SqlDialect): SqlConnectionConfig {
    if (dialect === 'postgresql') {
      return {
        targetId: dialect,
        host: this.readEnv('POSTGRES_HOST', this.readEnv('PGHOST', '127.0.0.1')),
        port: this.readPort('POSTGRES_PORT', this.readPort('PGPORT', 5432)),
        user: this.readEnv('POSTGRES_USER', this.readEnv('PGUSER', 'postgres')),
        password: this.readEnv('POSTGRES_PASSWORD', this.readEnv('PGPASSWORD', 'postgres')),
        database: this.readEnv('POSTGRES_DB', this.readEnv('PGDATABASE', 'products')),
      };
    }

    if (dialect === 'sqlserver') {
      return {
        targetId: dialect,
        host: this.readEnv('SQLSERVER_HOST', this.readEnv('MSSQL_HOST', '127.0.0.1')),
        port: this.readPort('SQLSERVER_PORT', this.readPort('MSSQL_PORT', 1433)),
        user: this.readEnv('SQLSERVER_USER', this.readEnv('MSSQL_USER', 'sa')),
        password: this.readEnv('SQLSERVER_PASSWORD', this.readEnv('MSSQL_PASSWORD', 'YourStrong!Passw0rd')),
        database: this.readEnv('SQLSERVER_DATABASE', this.readEnv('MSSQL_DATABASE', 'products')),
      };
    }

    return {
      targetId: dialect,
      host: this.readEnv('MYSQL_HOST', '127.0.0.1'),
      port: this.readPort('MYSQL_PORT', 3306),
      user: this.readEnv('MYSQL_USER', 'root'),
      password: this.readEnv('MYSQL_PASSWORD', this.readEnv('MYSQL_ROOT_PASSWORD', 'root')),
      database: this.readEnv('MYSQL_DATABASE', 'products'),
    };
  }

  private normalizeParameters(parameters?: SqlParameters): unknown[] {
    if (!parameters || parameters.length === 0) {
      return [];
    }
    return parameters.map((value) => (value === undefined ? null : value));
  }

  private readEnv(name: string, fallback: string): string {
    const value = process.env[name];
    if (value === undefined) {
      return fallback;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
  }

  private readPort(name: string, fallback: number): number {
    const parsed = Number.parseInt(this.readEnv(name, ''), 10);
    return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
  }

  private readIntEnv(name: string, fallback: number): number {
    const parsed = Number.parseInt(this.readEnv(name, ''), 10);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
  }

  private readBooleanEnv(name: string, fallback: boolean): boolean {
    const value = this.readEnv(name, '');
    if (value === '') {
      return fallback;
    }
    const normalized = value.toLowerCase();
    return normalized === 'true' || normalized === '1' || normalized === 'yes' || normalized === 'on';
  }
}

// === ARCHIVO: api/src/infrastructure/nosql/dynamodb.client.ts ===
import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import {
  CreateTableCommand,
  DescribeTableCommand,
  DynamoDBClient,
  ListTablesCommand,
} from '@aws-sdk/client-dynamodb';
import type {
  CreateTableCommandInput,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
  ScanCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import type {
  DeleteCommandInput,
  GetCommandInput,
  PutCommandInput,
  QueryCommandInput,
  ScanCommandInput,
  UpdateCommandInput,
} from '@aws-sdk/lib-dynamodb';
import { getDynamoDbConnectionConfig } from '../../config/database.config';
import type { DynamoDbConnectionConfig } from '../../config/database.config';

type DynamoRecord = Record<string, unknown>;

type DynamoOperation =
  | 'put'
  | 'get'
  | 'update'
  | 'delete'
  | 'query'
  | 'scan'
  | 'createTable'
  | 'describeTable'
  | 'listTables'
  | 'unknown';

/**
 * Adaptador de bajo nivel para DynamoDB.
 *
 * Se limita a operaciones genericas de elementos y administracion minima de
 * tabla que necesita el aprovisionamiento. No conoce Product ni las reglas
 * CRUD; los repositorios construyen los comandos y traducen las respuestas.
 */
@Injectable()
export class DynamoDbClient implements OnModuleDestroy {
  private static readonly DOCUMENT_COMMAND_NAMES: ReadonlySet<string> = new Set([
    'PutCommand',
    'GetCommand',
    'UpdateCommand',
    'DeleteCommand',
    'QueryCommand',
    'ScanCommand',
    'BatchGetCommand',
    'BatchWriteCommand',
    'TransactGetCommand',
    'TransactWriteCommand',
  ]);

  private readonly logger = new Logger(DynamoDbClient.name);
  private baseClient?: DynamoDBClient;
  private documentClient?: DynamoDBDocumentClient;
  private cachedConfiguration?: DynamoDbConnectionConfig;

  /**
   * Punto de entrada compatible con el puerto declarado por los repositorios.
   * Acepta comandos del SDK, comandos del DocumentClient o descripciones
   * planas con una propiedad operation/action.
   */
  async send(targetId: string, command: unknown): Promise<unknown>;
  async send(command: unknown): Promise<unknown>;
  async send(targetOrCommand: unknown, maybeCommand?: unknown): Promise<unknown> {
    const targetId =
      typeof targetOrCommand === 'string' && maybeCommand !== undefined ? targetOrCommand : 'dynamodb';
    const command = maybeCommand !== undefined ? maybeCommand : targetOrCommand;

    if (command === undefined || command === null) {
      throw new Error('El comando DynamoDB es obligatorio');
    }
    if (typeof command !== 'object') {
      throw new Error('El comando DynamoDB debe ser un objeto');
    }

    if (this.isDocumentCommand(command)) {
      return this.getDocumentClient().send(command as PutCommand);
    }
    if (this.isNativeCommand(command)) {
      return this.getBaseClient().send(command as never);
    }
    return this.sendPlain(targetId, command as DynamoRecord);
  }

  async putItem(item: DynamoRecord, tableName?: string): Promise<void> {
    const input: PutCommandInput = {
      TableName: this.resolveTableName(tableName),
      Item: item as PutCommandInput['Item'],
    };
    await this.getDocumentClient().send(new PutCommand(input));
  }

  async getItem(key: DynamoRecord, tableName?: string): Promise<DynamoRecord | null> {
    const input: GetCommandInput = {
      TableName: this.resolveTableName(tableName),
      Key: key as GetCommandInput['Key'],
    };
    const response = await this.getDocumentClient().send(new GetCommand(input));
    return (response.Item as DynamoRecord | undefined) ?? null;
  }

  async updateItem(
    key: DynamoRecord,
    attributes: DynamoRecord,
    tableName?: string,
  ): Promise<DynamoRecord | null> {
    const input = this.buildUpdateInput('dynamodb', {
      Key: key,
      updates: attributes,
      TableName: tableName,
    });
    const response = await this.getDocumentClient().send(new UpdateCommand(input));
    return (response.Attributes as DynamoRecord | undefined) ?? null;
  }

  async deleteItem(key: DynamoRecord, tableName?: string): Promise<boolean> {
    const input = this.buildDeleteInput('dynamodb', {
      Key: key,
      TableName: tableName,
      ReturnValues: 'ALL_OLD',
    });
    const response = await this.getDocumentClient().send(new DeleteCommand(input));
    return response.Attributes !== undefined;
  }

  async tableExists(tableName?: string): Promise<boolean> {
    const name = this.resolveTableName(tableName);
    try {
      await this.getBaseClient().send(new DescribeTableCommand({ TableName: name }));
      return true;
    } catch (error) {
      if (this.isNotFoundError(error)) {
        return false;
      }
      throw error;
    }
  }

  async hasTable(tableName?: string): Promise<boolean> {
    return this.tableExists(tableName);
  }

  async describeTable(tableName?: string): Promise<unknown> {
    const name = this.resolveTableName(tableName);
    return this.getBaseClient().send(new DescribeTableCommand({ TableName: name }));
  }

  async createTable(definition: unknown): Promise<unknown> {
    const input = this.buildCreateTableInput(definition);
    try {
      return await this.getBaseClient().send(new CreateTableCommand(input));
    } catch (error) {
      if (this.isResourceInUseError(error)) {
        return this.describeTable(input.TableName);
      }
      throw error;
    }
  }

  async ensureTable(definition: unknown): Promise<boolean> {
    const tableName = this.extractTableName(definition);
    if (await this.tableExists(tableName)) {
      return false;
    }
    await this.createTable(definition);
    return true;
  }

  async createTableIfNotExists(definition: unknown): Promise<boolean> {
    return this.ensureTable(definition);
  }

  async provisionTable(definition: unknown): Promise<boolean> {
    return this.ensureTable(definition);
  }

  async onModuleDestroy(): Promise<void> {
    this.destroy();
  }

  destroy(): void {
    if (this.baseClient) {
      this.baseClient.destroy();
      this.baseClient = undefined;
    }
    this.documentClient = undefined;
  }

  private getBaseClient(): DynamoDBClient {
    if (!this.baseClient) {
      this.baseClient = new DynamoDBClient(this.buildClientConfig());
    }
    return this.baseClient;
  }

  private getDocumentClient(): DynamoDBDocumentClient {
    if (!this.documentClient) {
      this.documentClient = DynamoDBDocumentClient.from(this.getBaseClient(), {
        marshallOptions: {
          removeUndefinedValues: true,
        },
      });
    }
    return this.documentClient;
  }

  private buildClientConfig(): DynamoDBClientConfig {
    const config = this.configuration();
    const clientConfig: DynamoDBClientConfig = { region: config.region };
    const endpoint =
      config.endpoint ??
      this.optionalEnv('AWS_ENDPOINT_URL') ??
      this.optionalEnv('AWS_ENDPOINT_URL_DYNAMODB');

    if (endpoint) {
      clientConfig.endpoint = endpoint;
    }

    const accessKeyId = config.credentials?.accessKeyId ?? this.optionalEnv('AWS_ACCESS_KEY_ID');
    const secretAccessKey = config.credentials?.secretAccessKey ?? this.optionalEnv('AWS_SECRET_ACCESS_KEY');

    if (accessKeyId && secretAccessKey) {
      clientConfig.credentials = { accessKeyId, secretAccessKey };
    } else if (endpoint) {
      clientConfig.credentials = { accessKeyId: 'local', secretAccessKey: 'local' };
    }

    return clientConfig;
  }

  private configuration(): DynamoDbConnectionConfig {
    if (this.cachedConfiguration) {
      return this.cachedConfiguration;
    }

    try {
      this.cachedConfiguration = getDynamoDbConnectionConfig('dynamodb');
    } catch (error) {
      this.logger.warn('Configuracion de DynamoDB invalida; se aplican valores por defecto locales.');
      this.cachedConfiguration = {
        targetId: 'dynamodb',
        region: this.readEnv('AWS_REGION', 'us-east-1'),
        tableName: this.readEnv('DYNAMODB_TABLE', 'products'),
      };
    }
    return this.cachedConfiguration;
  }

  private isDocumentCommand(command: object): boolean {
    const name = command.constructor?.name ?? '';
    return DynamoDbClient.DOCUMENT_COMMAND_NAMES.has(name);
  }

  private isNativeCommand(command: object): boolean {
    const name = command.constructor?.name ?? '';
    return name.endsWith('Command') && !DynamoDbClient.DOCUMENT_COMMAND_NAMES.has(name);
  }

  private async sendPlain(targetId: string, command: DynamoRecord): Promise<unknown> {
    const operation = this.operationOf(command);
    const tableName = this.tableNameFrom(command, targetId);

    switch (operation) {
      case 'put':
        await this.putItem(this.recordOf(command.Item ?? command.item), tableName);
        return {};
      case 'get':
        return this.getItem(this.recordOf(command.Key ?? command.key), tableName);
      case 'update':
        return this.updateItem(
          this.recordOf(command.Key ?? command.key),
          this.recordOf(command.Attributes ?? command.attributes ?? command.updates),
          tableName,
        );
      case 'delete':
        return this.deleteItem(this.recordOf(command.Key ?? command.key), tableName);
      case 'describeTable':
        return this.describeTable(tableName);
      case 'createTable':
        return this.createTable({ ...command, TableName: tableName });
      case 'listTables':
        return this.getBaseClient().send(new ListTablesCommand({}));
      case 'query':
        return this.getDocumentClient().send(
          new QueryCommand({ ...(command as QueryCommandInput), TableName: tableName }),
        );
      case 'scan':
        return this.getDocumentClient().send(
          new ScanCommand({ ...(command as ScanCommandInput), TableName: tableName }),
        );
      default:
        throw new Error(`Operacion DynamoDB no soportada: ${operation}`);
    }
  }

  private operationOf(command: DynamoRecord): DynamoOperation {
    const raw = this.firstString(command.operation, command.action) ?? '';
    const normalized = raw.toLowerCase().replace(/command$/, '');
    switch (normalized) {
      case 'put':
      case 'putitem':
        return 'put';
      case 'get':
      case 'getitem':
        return 'get';
      case 'update':
      case 'updateitem':
        return 'update';
      case 'delete':
      case 'deleteitem':
        return 'delete';
      case 'query':
        return 'query';
      case 'scan':
        return 'scan';
      case 'createtable':
        return 'createTable';
      case 'describetable':
        return 'describeTable';
      case 'listtables':
        return 'listTables';
      default:
        return 'unknown';
    }
  }

  private buildUpdateInput(
    targetId: string,
    payload: { Key: DynamoRecord; updates: DynamoRecord; TableName?: string },
  ): UpdateCommandInput {
    const names: Record<string, string> = {};
    const values: Record<string, unknown> = {};
    const assignments: string[] = [];

    Object.entries(payload.updates).forEach(([key, value], index) => {
      const nameToken = `#f${index}`;
      const valueToken = `:v${index}`;
      names[nameToken] = key;
      values[valueToken] = value;
      assignments.push(`${nameToken} = ${valueToken}`);
    });

    if (assignments.length === 0) {
      throw new Error('La actualizacion DynamoDB requiere al menos un atributo');
    }

    return {
      TableName: this.resolveTableName(payload.TableName, targetId),
      Key: payload.Key as UpdateCommandInput['Key'],
      UpdateExpression: `SET ${assignments.join(', ')}`,
      ExpressionAttributeNames: names,
      ExpressionAttributeValues: values as UpdateCommandInput['ExpressionAttributeValues'],
      ConditionExpression: 'attribute_exists(id)',
      ReturnValues: 'ALL_NEW',
    };
  }

  private buildDeleteInput(
    targetId: string,
    payload: { Key: DynamoRecord; TableName?: string; ReturnValues: 'ALL_OLD' },
  ): DeleteCommandInput {
    return {
      TableName: this.resolveTableName(payload.TableName, targetId),
      Key: payload.Key as DeleteCommandInput['Key'],
      ConditionExpression: 'attribute_exists(id)',
      ReturnValues: payload.ReturnValues,
    };
  }

  private buildCreateTableInput(definition: unknown): CreateTableCommandInput {
    const record = this.isRecord(definition) ? definition : {};
    const nested = this.isRecord(record.input) ? record.input : record;
    const tableName = this.extractTableName(definition);
    const keySchema = (nested.KeySchema ?? [{ AttributeName: 'id', KeyType: 'HASH' }]) as CreateTableCommandInput['KeySchema'];
    const attributeDefinitions = (nested.AttributeDefinitions ?? [
      { AttributeName: 'id', AttributeType: 'S' },
    ]) as CreateTableCommandInput['AttributeDefinitions'];

    return {
      TableName: tableName,
      KeySchema: keySchema,
      AttributeDefinitions: attributeDefinitions,
      BillingMode: 'PAY_PER_REQUEST',
    };
  }

  private extractTableName(definition: unknown): string {
    if (typeof definition === 'string' && definition.trim().length > 0) {
      return definition.trim();
    }

    const record = this.isRecord(definition) ? definition : {};
    const nested = this.isRecord(record.input) ? record.input : {};
    const explicit = this.firstString(
      record.TableName,
      record.tableName,
      record.name,
      nested.TableName,
      nested.tableName,
      nested.name,
    );

    return explicit ?? this.resolveTableName();
  }

  private tableNameFrom(payload: DynamoRecord, targetId?: string): string {
    const explicit = this.firstString(payload.TableName, payload.tableName, payload.table);
    return this.resolveTableName(explicit, targetId);
  }

  private resolveTableName(tableName?: string, targetId?: string): string {
    if (tableName && tableName.trim().length > 0) {
      return tableName.trim();
    }

    if (targetId && targetId !== 'dynamodb') {
      const suffix = targetId.toUpperCase().replace(/[^A-Z0-9]/g, '_');
      const specific = this.optionalEnv('DYNAMODB_TABLE_' + suffix);
      if (specific) {
        return specific;
      }
    }

    const configured = this.configuration().tableName;
    if (configured && configured.trim().length > 0) {
      return configured.trim();
    }
    return this.readEnv('DYNAMODB_TABLE', 'products');
  }

  private recordOf(value: unknown): DynamoRecord {
    return this.isRecord(value) ? value : {};
  }

  private isNotFoundError(error: unknown): boolean {
    if (!error || typeof error !== 'object') {
      return false;
    }
    const candidate = error as { name?: string; __type?: string; $metadata?: { httpStatusCode?: number } };
    return (
      candidate.name === 'ResourceNotFoundException' ||
      (candidate.__type ?? '').includes('ResourceNotFound') ||
      candidate.$metadata?.httpStatusCode === 404
    );
  }

  private isResourceInUseError(error: unknown): boolean {
    if (!error || typeof error !== 'object') {
      return false;
    }
    const candidate = error as { name?: string; __type?: string };
    return (
      candidate.name === 'ResourceInUseException' || (candidate.__type ?? '').includes('ResourceInUse')
    );
  }

  private firstString(...values: unknown[]): string | undefined {
    for (const value of values) {
      if (typeof value === 'string' && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  private isRecord(value: unknown): value is DynamoRecord {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private readEnv(name: string, fallback: string): string {
    const value = process.env[name];
    if (value === undefined) {
      return fallback;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
  }

  private optionalEnv(name: string): string | undefined {
    const value = process.env[name];
    if (value === undefined) {
      return undefined;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
}

// === ARCHIVO: api/src/infrastructure/nosql/mongodb.client.ts ===
import {
  Inject,
  Injectable,
  Logger,
  OnApplicationShutdown,
  Optional,
} from '@nestjs/common';

import type { DatabaseTarget, NoSqlDatabaseTarget } from '../../domain/models/database.model';

/**
 * Configuración de conexión de MongoDB. Los campos de timeout y pool viven
 * aquí, en el tipo local del adaptador, para no depender del tipo tipado de
 * configuración que solo declara URI, base, colección y destino.
 */
export interface MongoDbConnectionSettings {
  readonly targetId?: string;
  readonly uri?: string;
  readonly database?: string;
  readonly collection?: string;
  readonly serverSelectionTimeoutMS?: number;
  readonly connectTimeoutMS?: number;
  readonly maxPoolSize?: number;
  readonly minPoolSize?: number;
}

export interface MongoDbConnectionConfig {
  readonly targetId: 'mongodb';
  readonly uri: string;
  readonly database: string;
  readonly collection: string;
}

export type MongoDbClientConfig =
  | MongoDbConnectionConfig
  | MongoDbConnectionSettings
  | string;

export interface MongoDbConnection {
  readonly targetId: string;
  readonly uri: string;
  readonly databaseName: string;
  readonly collectionName: string;
  readonly client: MongoClientLike;
  readonly database: MongoDatabaseLike;
  readonly collection: MongoCollectionLike;
}

export type MongoDbConnectionHandle = MongoDbConnection;
export type MongoDbClientConnection = MongoDbConnection;
export type MongoDbCollectionHandle = MongoCollectionLike;

export interface MongoDbDocument {
  readonly _id?: string;
  readonly id: string;
  readonly [key: string]: unknown;
}

export type MongoDbFilter<T extends object = MongoDbDocument> = {
  readonly [P in keyof T]?: T[P] | MongoDbFilterOperator<T[P]> | undefined;
} & {
  readonly [key: string]: unknown;
};

export interface MongoDbFilterOperator<T> {
  readonly $eq?: T;
  readonly $ne?: T;
  readonly $in?: readonly T[];
  readonly $nin?: readonly T[];
  readonly $gt?: T;
  readonly $gte?: T;
  readonly $lt?: T;
  readonly $lte?: T;
  readonly $exists?: boolean;
}

export interface MongoDbInsertResult {
  readonly acknowledged: boolean;
  readonly insertedId: string;
}

export type MongoDbFindOptions = Record<string, unknown>;
export type MongoDbUpdate = Record<string, unknown>;
export type MongoDbUpdateOptions = Record<string, unknown>;
export type MongoDbDeleteOptions = Record<string, unknown>;

export interface MongoDbWriteResult {
  readonly acknowledged: boolean;
  readonly matchedCount: number;
  readonly modifiedCount: number;
  readonly upsertedCount: number;
  readonly upsertedId: string | null;
  readonly raw: unknown;
}

export interface MongoDbDeleteResult {
  readonly acknowledged: boolean;
  readonly deletedCount: number;
  readonly raw: unknown;
}

export interface MongoDbBulkWriteResult {
  readonly acknowledged: boolean;
  readonly insertedCount: number;
  readonly matchedCount: number;
  readonly modifiedCount: number;
  readonly deletedCount: number;
  readonly upsertedCount: number;
  readonly raw: unknown;
}

/**
 * Token opcional para inyectar opciones explícitas (pruebas o módulos que
 * quieran sobrescribir la configuración por entorno).
 */
export const MONGODB_CLIENT_OPTIONS = 'MONGODB_CLIENT_OPTIONS';

export type MongoDbClientOptions =
  | MongoDbConnectionSettings
  | MongoDbConnectionConfig
  | (() => MongoDbConnectionSettings | MongoDbConnectionConfig);

export interface MongoDbClientOptionsProvider {
  getMongoDbOptions():
    | MongoDbConnectionSettings
    | MongoDbConnectionConfig
    | Promise<MongoDbConnectionSettings | MongoDbConnectionConfig>;
}

const MONGO_TARGET_ID = 'mongodb';
const DEFAULT_URI = 'mongodb://localhost:27017';
const DEFAULT_DATABASE = 'pragma_products';
const DEFAULT_COLLECTION = 'products';
const DEFAULT_CONNECT_TIMEOUT_MS = 10_000;
const DEFAULT_SERVER_SELECTION_TIMEOUT_MS = 5_000;
const DEFAULT_MAX_POOL_SIZE = 10;
const DEFAULT_MIN_POOL_SIZE = 0;

interface ResolvedMongoConfig {
  readonly targetId: string;
  readonly uri: string;
  readonly database: string;
  readonly collection: string;
  readonly serverSelectionTimeoutMS: number;
  readonly connectTimeoutMS: number;
  readonly maxPoolSize: number;
  readonly minPoolSize: number;
}

/**
 * Adaptador de infraestructura para MongoDB.
 *
 * Administra conexiones perezosas, resuelve base y colección, y expone
 * operaciones genéricas. La persistencia de productos vive en el repositorio
 * NoSQL; este adaptador solo gestiona el acceso al driver.
 *
 * Nada se conecta durante el arranque: el driver se carga y la conexión se
 * abre en el primer uso. Una falla de MongoDB se propaga a quien la pidió y
 * no tumba el proceso.
 */
@Injectable()
export class MongoDbClient implements OnApplicationShutdown {
  private readonly logger = new Logger(MongoDbClient.name);
  private readonly connections = new Map<string, Promise<MongoDbConnection>>();
  private driver?: MongoDriverLike;
  private shuttingDown = false;

  constructor(
    @Optional()
    @Inject(MONGODB_CLIENT_OPTIONS)
    private readonly options?: MongoDbClientOptions,
  ) {}

  /**
   * Obtiene (o crea perezosamente) una conexión reutilizable para el destino.
   *
   * @param target Destino de dominio, configuración, URI o `undefined` para
   *               usar únicamente el entorno.
   * @throws Error si la conexión no puede establecerse o la app se cierra.
   */
  async getConnection(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoDbConnection> {
    if (this.shuttingDown) {
      throw new Error('No se puede abrir una conexión de MongoDB durante el cierre de la aplicación.');
    }

    const config = await this.resolveConfig(target);
    const key = `${config.uri}|${config.database}`;

    const existing = this.connections.get(key);
    if (existing) {
      return existing;
    }

    const pending = this.openConnection(config);
    this.connections.set(key, pending);

    try {
      return await pending;
    } catch (error) {
      this.connections.delete(key);
      throw error;
    }
  }

  async getClient(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoClientLike> {
    const connection = await this.getConnection(target);
    return connection.client;
  }

  async getDatabase(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<MongoDatabaseLike> {
    const connection = await this.getConnection(target);
    return connection.database;
  }

  /**
   * Devuelve la colección indicada o, si se omite, la colección configurada.
   */
  async getCollection(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<MongoCollectionLike> {
    const connection = await this.getConnection(target);

    if (!collectionName || collectionName.trim() === '') {
      return connection.collection;
    }

    return connection.database.collection(collectionName.trim());
  }

  async insertOne<T extends MongoDbDocument = MongoDbDocument>(
    document: T,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<MongoDbInsertResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.insertOne(this.asDocument(document));

    return {
      acknowledged: this.isAcknowledged(result),
      insertedId:
        this.asString(this.readField(result, 'insertedId')) ?? String(document.id),
    };
  }

  async find<T extends MongoDbDocument = MongoDbDocument>(
    filter: MongoDbFilter<T> | Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbFindOptions,
  ): Promise<T[]> {
    const collection = await this.getCollection(target, collectionName);
    const cursor = collection.find(this.asFilter(filter), options ?? {});
    const rows = await cursor.toArray();

    return rows.filter((row): row is T => this.isRecord(row)) as T[];
  }

  async findOne<T extends MongoDbDocument = MongoDbDocument>(
    filter: MongoDbFilter<T> | Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<T | null> {
    const collection = await this.getCollection(target, collectionName);
    const row = await collection.findOne(this.asFilter(filter));

    return this.isRecord(row) ? (row as T) : null;
  }

  async updateOne(
    filter: Record<string, unknown>,
    update: MongoDbUpdate,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbUpdateOptions,
  ): Promise<MongoDbWriteResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.updateOne(
      this.asFilter(filter),
      update,
      options ?? {},
    );

    return this.normalizeWriteResult(result);
  }

  async replaceOne(
    filter: Record<string, unknown>,
    replacement: MongoDbDocument,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbUpdateOptions,
  ): Promise<MongoDbWriteResult> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.replaceOne) {
      throw new Error('El driver de MongoDB configurado no expone replaceOne.');
    }

    const result = await collection.replaceOne(
      this.asFilter(filter),
      this.asDocument(replacement),
      options ?? {},
    );

    return this.normalizeWriteResult(result);
  }

  async deleteOne(
    filter: Record<string, unknown>,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbDeleteOptions,
  ): Promise<MongoDbDeleteResult> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.deleteOne) {
      throw new Error('El driver de MongoDB configurado no expone deleteOne.');
    }

    const result = await collection.deleteOne(this.asFilter(filter), options ?? {});
    return this.normalizeDeleteResult(result);
  }

  async deleteMany(
    filter: Record<string, unknown>,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
    options?: MongoDbDeleteOptions,
  ): Promise<MongoDbDeleteResult> {
    const collection = await this.getCollection(target, collectionName);
    const result = await collection.deleteMany(this.asFilter(filter), options ?? {});

    return this.normalizeDeleteResult(result);
  }

  async countDocuments(
    filter: Record<string, unknown> | undefined,
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
    collectionName?: string,
  ): Promise<number> {
    const collection = await this.getCollection(target, collectionName);

    if (!collection.countDocuments) {
      throw new Error('El driver de MongoDB configurado no expone countDocuments.');
    }

    return this.asCount(await collection.countDocuments(this.asFilter(filter)));
  }

  /**
   * Cierra todas las conexiones abiertas. Un fallo al cerrar se registra y
   * no interrumpe el apagado.
   */
  async onApplicationShutdown(): Promise<void> {
    this.shuttingDown = true;
    const pending = [...this.connections.values()];
    this.connections.clear();

    await Promise.all(
      pending.map(async (connectionPromise) => {
        try {
          const connection = await connectionPromise;
          await connection.client.close?.();
        } catch (error) {
          this.logger.warn(`No se pudo cerrar una conexión de MongoDB: ${this.errorMessage(error)}`);
        }
      }),
    );
  }

  private async openConnection(config: ResolvedMongoConfig): Promise<MongoDbConnection> {
    const driver = this.getDriver();

    const client = new driver.MongoClient(config.uri, {
      serverSelectionTimeoutMS: config.serverSelectionTimeoutMS,
      connectTimeoutMS: config.connectTimeoutMS,
      maxPoolSize: config.maxPoolSize,
      minPoolSize: config.minPoolSize,
    });

    try {
      await client.connect?.();
    } catch (error) {
      this.logger.error(`No fue posible conectar con MongoDB (base ${config.database}): ${this.errorMessage(error)}`);
      throw error;
    }

    const database = client.db(config.database);
    const collection = database.collection(config.collection);

    this.logger.log(`Conexión a MongoDB establecida (base ${config.database}, colección ${config.collection}).`);

    return {
      targetId: config.targetId,
      uri: config.uri,
      databaseName: config.database,
      collectionName: config.collection,
      client,
      database,
      collection,
    };
  }

  private getDriver(): MongoDriverLike {
    if (!this.driver) {
      this.driver = require('mongodb') as MongoDriverLike;
    }

    return this.driver;
  }

  private async resolveConfig(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): Promise<ResolvedMongoConfig> {
    const optionSettings = await this.resolveOptionSettings();
    const targetSettings = this.settingsFromTarget(target);
    const merged: MongoDbConnectionSettings = { ...optionSettings, ...targetSettings };

    return {
      targetId: MONGO_TARGET_ID,
      uri: this.firstText(merged.uri, process.env.MONGODB_URI, DEFAULT_URI),
      database: this.firstText(merged.database, process.env.MONGODB_DB, DEFAULT_DATABASE),
      collection: this.firstText(
        merged.collection,
        process.env.MONGODB_COLLECTION,
        DEFAULT_COLLECTION,
      ),
      serverSelectionTimeoutMS:
        merged.serverSelectionTimeoutMS ?? DEFAULT_SERVER_SELECTION_TIMEOUT_MS,
      connectTimeoutMS: merged.connectTimeoutMS ?? DEFAULT_CONNECT_TIMEOUT_MS,
      maxPoolSize: merged.maxPoolSize ?? DEFAULT_MAX_POOL_SIZE,
      minPoolSize: merged.minPoolSize ?? DEFAULT_MIN_POOL_SIZE,
    };
  }

  private async resolveOptionSettings(): Promise<MongoDbConnectionSettings> {
    const raw = typeof this.options === 'function' ? this.options() : this.options;

    if (this.isOptionsProvider(raw)) {
      return this.copySettings(await raw.getMongoDbOptions());
    }

    return this.copySettings(raw);
  }

  private settingsFromTarget(
    target?: DatabaseTarget | NoSqlDatabaseTarget | MongoDbClientConfig,
  ): MongoDbConnectionSettings {
    if (typeof target === 'string') {
      return target.includes('://') ? { uri: target } : {};
    }

    if (!this.isRecord(target)) {
      return {};
    }

    if (this.isDatabaseTarget(target)) {
      return {};
    }

    return this.copySettings(target as MongoDbConnectionSettings);
  }

  private copySettings(source: unknown): MongoDbConnectionSettings {
    if (!this.isRecord(source)) {
      return {};
    }

    return {
      uri: this.asText(source.uri),
      database: this.asText(source.database),
      collection: this.asText(source.collection),
      serverSelectionTimeoutMS: this.asPositiveNumber(source.serverSelectionTimeoutMS),
      connectTimeoutMS: this.asPositiveNumber(source.connectTimeoutMS),
      maxPoolSize: this.asPositiveNumber(source.maxPoolSize),
      minPoolSize: this.asPositiveNumber(source.minPoolSize),
    };
  }

  private normalizeWriteResult(result: unknown): MongoDbWriteResult {
    return {
      acknowledged: this.isAcknowledged(result),
      matchedCount: this.asCount(this.readField(result, 'matchedCount')),
      modifiedCount: this.asCount(this.readField(result, 'modifiedCount')),
      upsertedCount: this.asCount(this.readField(result, 'upsertedCount')),
      upsertedId: this.asString(this.readField(result, 'upsertedId')) ?? null,
      raw: result,
    };
  }

  private normalizeDeleteResult(result: unknown): MongoDbDeleteResult {
    return {
      acknowledged: this.isAcknowledged(result),
      deletedCount: this.asCount(this.readField(result, 'deletedCount')),
      raw: result,
    };
  }

  private asDocument(value: object): Record<string, unknown> {
    if (!this.isRecord(value)) {
      throw new Error('El documento de MongoDB debe ser un objeto.');
    }

    return value;
  }

  private asFilter(
    filter: MongoDbFilter<object> | Record<string, unknown> | undefined,
  ): Record<string, unknown> {
    return this.isRecord(filter) ? filter : {};
  }

  private asCount(value: unknown): number {
    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      return Math.floor(value);
    }

    if (typeof value === 'bigint') {
      return Number(value);
    }

    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0;
    }

    return 0;
  }

  private asPositiveNumber(value: unknown): number | undefined {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
      return Math.floor(value);
    }

    return undefined;
  }

  private asText(value: unknown): string | undefined {
    if (typeof value !== 'string') {
      return undefined;
    }

    const trimmed = value.trim();
    return trimmed === '' ? undefined : trimmed;
  }

  private asString(value: unknown): string | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'number' || typeof value === 'bigint') {
      return String(value);
    }

    if (this.isObjectIdLike(value)) {
      return value.toHexString();
    }

    return String(value);
  }

  private firstText(...values: Array<string | undefined>): string {
    for (const value of values) {
      const text = this.asText(value);
      if (text) {
        return text;
      }
    }

    return '';
  }

  private readField(source: unknown, key: string): unknown {
    return this.isRecord(source) ? source[key] : undefined;
  }

  private isAcknowledged(value: unknown): boolean {
    return this.readField(value, 'acknowledged') === true;
  }

  private isDatabaseTarget(value: unknown): boolean {
    return (
      this.isRecord(value) &&
      typeof value.id === 'string' &&
      typeof value.engine === 'string' &&
      typeof value.kind === 'string' &&
      value.engine !== 'mongodb' &&
      value.noSqlEngine !== 'mongodb'
    );
  }

  private isOptionsProvider(value: unknown): value is MongoDbClientOptionsProvider {
    return (
      this.isRecord(value) &&
      typeof (value as { getMongoDbOptions?: unknown }).getMongoDbOptions === 'function'
    );
  }

  private isObjectIdLike(value: unknown): value is { toHexString(): string } {
    return (
      this.isRecord(value) &&
      typeof (value as { toHexString?: unknown }).toHexString === 'function'
    );
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === 'string') {
      return error;
    }

    return 'Error desconocido';
  }
}

interface MongoClientLike {
  connect?(): Promise<unknown>;
  close?(): Promise<unknown>;
  db(name: string): MongoDatabaseLike;
}

interface MongoDatabaseLike {
  collection(name: string): MongoCollectionLike;
  command?(command: Record<string, unknown>): Promise<unknown>;
}

interface MongoCursorLike {
  toArray(): Promise<unknown[]>;
}

interface MongoCollectionLike {
  insertOne(document: Record<string, unknown>): Promise<unknown>;
  findOne(filter: Record<string, unknown>): Promise<unknown>;
  find(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): MongoCursorLike;
  updateOne(
    filter: Record<string, unknown>,
    update: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  replaceOne?(
    filter: Record<string, unknown>,
    replacement: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  deleteOne?(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  deleteMany(
    filter: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<unknown>;
  countDocuments?(filter: Record<string, unknown>): Promise<unknown>;
}

interface MongoDriverLike {
  MongoClient: new (
    uri: string,
    options?: Record<string, unknown>,
  ) => MongoClientLike;
}

// === ARCHIVO: api/src/presentation/http/dto/product.dto.ts ===
import { Transform, Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';
import { Product } from '../../../domain/models/product.model';
import {
  VerificationReport,
  VerificationResult,
  VerificationTarget,
} from '../../../domain/models/verification.model';

/**
 * Lista blanca de destinos. El DTO nunca acepta un nombre de host, tabla,
 * coleccion ni dialecto: solo el identificador logico que el dominio resuelve.
 */
export const PRODUCT_TARGET_IDS = [
  'mysql',
  'postgresql',
  'sqlserver',
  'dynamodb',
  'mongodb',
] as const;

const normalizeTargetId = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

const normalizeName = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' ? value.trim() : value;

/**
 * Cuerpo de POST /api/products. La validacion se ejecuta en el borde HTTP
 * para que los servicios reciban un ProductInput ya saneado.
 */
export class CreateProductRequest {
  @Transform(normalizeTargetId)
  @IsString({ message: 'targetId must be a string' })
  @IsNotEmpty({ message: 'targetId is required' })
  @IsIn(PRODUCT_TARGET_IDS, {
    message: `targetId must be one of: ${PRODUCT_TARGET_IDS.join(', ')}`,
  })
  targetId!: string;

  @Transform(normalizeName)
  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Length(1, 120, { message: 'name must contain between 1 and 120 characters' })
  name!: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false },
    { message: 'price must be a finite number with at most two decimals' },
  )
  @Min(0, { message: 'price must be greater than or equal to zero' })
  price!: number;

  @Type(() => Number)
  @IsInt({ message: 'stock must be an integer' })
  @Min(0, { message: 'stock must be greater than or equal to zero' })
  stock!: number;
}

/**
 * Cuerpo de PUT /api/products/{id}. Se declara explicito en vez de reutilizar
 * PartialType para que el contrato completo siga siendo visible y estable.
 */
export class UpdateProductRequest {
  @Transform(normalizeTargetId)
  @IsString({ message: 'targetId must be a string' })
  @IsNotEmpty({ message: 'targetId is required' })
  @IsIn(PRODUCT_TARGET_IDS, {
    message: `targetId must be one of: ${PRODUCT_TARGET_IDS.join(', ')}`,
  })
  targetId!: string;

  @Transform(normalizeName)
  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Length(1, 120, { message: 'name must contain between 1 and 120 characters' })
  name!: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2, allowNaN: false, allowInfinity: false },
    { message: 'price must be a finite number with at most two decimals' },
  )
  @Min(0, { message: 'price must be greater than or equal to zero' })
  price!: number;

  @Type(() => Number)
  @IsInt({ message: 'stock must be an integer' })
  @Min(0, { message: 'stock must be greater than or equal to zero' })
  stock!: number;
}

/** Representacion publica de un producto, independiente de la fila o item. */
export class Product {
  id!: string;
  targetId!: string;
  name!: string;
  price!: number;
  stock!: number;

  static fromDomain(product: Product): Product {
    return Product.from(product);
  }

  static from(product: Product): Product {
    const dto = new Product();
    dto.id = product.id;
    dto.targetId = product.targetId;
    dto.name = product.name;
    dto.price = product.price;
    dto.stock = product.stock;
    return dto;
  }

  static fromDomainList(products: readonly Product[]): Product[] {
    return products.map((product) => Product.from(product));
  }
}

export class DeleteProductResponse {
  id!: string;
  targetId!: string;
  deleted!: boolean;

  static from(id: string, targetId: string, deleted: boolean): DeleteProductResponse {
    const dto = new DeleteProductResponse();
    dto.id = id;
    dto.targetId = targetId;
    dto.deleted = deleted;
    return dto;
  }
}

export class VerificationTarget implements VerificationTarget {
  id!: string;
  engine!: string;
  kind!: string;

  static fromDomain(target: VerificationTarget): VerificationTarget {
    const dto = new VerificationTarget();
    dto.id = target.id;
    dto.engine = target.engine;
    dto.kind = target.kind;
    return dto;
  }
}

export class VerificationResult implements VerificationResult {
  targetId!: string;
  operation!: string;
  success!: boolean;
  detail!: string;
  durationMs!: number;

  static fromDomain(result: VerificationResult): VerificationResult {
    const dto = new VerificationResult();
    dto.targetId = result.targetId;
    dto.operation = result.operation;
    dto.success = result.success;
    dto.detail = result.detail;
    dto.durationMs = result.durationMs;
    return dto;
  }
}

export class VerificationReport implements VerificationReport {
  @IsString()
  generatedAt!: string;

  successful!: boolean;

  @ValidateNested({ each: true })
  @Type(() => VerificationTarget)
  targets!: VerificationTarget[];

  @ValidateNested({ each: true })
  @Type(() => VerificationResult)
  results!: VerificationResult[];

  static fromDomain(report: VerificationReport): VerificationReport {
    const dto = new VerificationReport();
    dto.generatedAt = report.generatedAt;
    dto.successful = report.successful;
    dto.targets = report.targets.map((target) => VerificationTarget.fromDomain(target));
    dto.results = report.results.map((result) => VerificationResult.fromDomain(result));
    return dto;
  }
}

/** Alias con sufijo Dto para consumidores que prefieren ese convenio. */
export {
  CreateProductRequest as CreateProductRequestDto,
  UpdateProductRequest as UpdateProductRequestDto,
  Product as ProductResponseDto,
  DeleteProductResponse as DeleteProductResponseDto,
  VerificationTarget as VerificationTargetDto,
  VerificationResult as VerificationResultDto,
  VerificationReport as VerificationReportDto,
};

/** Mapeos funcionales de conveniencia para los controladores HTTP. */
export const toProductResponse = (product: Product): Product => Product.from(product);

export const toDeleteProductResponse = (
  id: string,
  targetId: string,
  deleted: boolean,
): DeleteProductResponse => DeleteProductResponse.from(id, targetId, deleted);

export const toVerificationReport = (report: VerificationReport): VerificationReport =>
  VerificationReport.fromDomain(report);

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';

import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

function readPort(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : fallback;
}

function resolveCorsOrigins(): boolean | string[] | RegExp[] {
  const configured = process.env.CORS_ORIGIN?.trim();

  if (configured === '*') {
    return true;
  }

  if (configured) {
    return configured
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin.length > 0);
  }

  return [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/];
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: resolveCorsOrigins(),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  app.enableShutdownHooks();

  const port = readPort(process.env.PORT ?? process.env.API_PORT, 3000);
  await app.listen(port, '0.0.0.0');

  logger.log(`API de productos disponible en http://localhost:${port}/api`);
}

void bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  const message = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : undefined;

  logger.error(`No fue posible iniciar la API: ${message}`, stack);
  process.exitCode = 1;
});

// === ARCHIVO: api/src/app.module.ts ===
import { Module } from '@nestjs/common';

import { CrudVerificationService } from './application/services/crud-verification.service';
import { NoSqlProductService } from './application/services/nosql-product.service';
import { SqlProductService } from './application/services/sql-product.service';
import { PRODUCT_NOSQL_STORE, type ProductNoSqlStore } from './domain/ports/product-nosql.store';
import { PRODUCT_SQL_STORE, type ProductSqlStore } from './domain/ports/product-sql.store';
import { DynamoDbClient } from './infrastructure/nosql/dynamodb.client';
import { MongoDbClient } from './infrastructure/nosql/mongodb.client';
import { NoSqlProductRepository } from './infrastructure/nosql/nosql-product.repository';
import { SchemaProvisioner } from './infrastructure/schema/schema-provisioner';
import { SqlProductRepository } from './infrastructure/sql/sql-product.repository';
import { SqlClient } from './infrastructure/sql/sql.client';
import {
  NOSQL_PRODUCT_SERVICE_REGISTRY,
  NOSQL_PRODUCT_TARGET_IDS,
  ProductsController,
  SQL_PRODUCT_SERVICE_REGISTRY,
  SQL_PRODUCT_TARGET_IDS,
  type ProductServiceRegistry,
  type TargetProductService,
} from './presentation/http/products.controller';
import { VerificationController } from './presentation/http/verification.controller';

function createServiceRegistry(
  targetIds: readonly string[],
  factory: (targetId: string) => TargetProductService,
): ProductServiceRegistry {
  const registry: Record<string, TargetProductService> = {};

  for (const targetId of targetIds) {
    registry[targetId] = factory(targetId);
  }

  return registry;
}

function readTargetFromEnvironment(name: string, fallback: string): string {
  const configured = process.env[name]?.trim();
  return configured && configured.length > 0 ? configured : fallback;
}

@Module({
  controllers: [ProductsController, VerificationController],
  providers: [
    SqlClient,
    DynamoDbClient,
    {
      provide: MongoDbClient,
      useFactory: (): MongoDbClient => new MongoDbClient(),
    },
    {
      provide: SchemaProvisioner,
      useFactory: (
        sqlClient: SqlClient,
        dynamoDbClient: DynamoDbClient,
        mongoDbClient: MongoDbClient,
      ): SchemaProvisioner =>
        new SchemaProvisioner(sqlClient, dynamoDbClient, mongoDbClient),
      inject: [SqlClient, DynamoDbClient, MongoDbClient],
    },
    {
      provide: SqlProductRepository,
      useFactory: (sqlClient: SqlClient): SqlProductRepository =>
        new SqlProductRepository(sqlClient),
      inject: [SqlClient],
    },
    {
      provide: NoSqlProductRepository,
      useFactory: (
        dynamoDbClient: DynamoDbClient,
        mongoDbClient: MongoDbClient,
      ): NoSqlProductRepository =>
        new NoSqlProductRepository(dynamoDbClient, mongoDbClient),
      inject: [DynamoDbClient, MongoDbClient],
    },
    {
      provide: PRODUCT_SQL_STORE,
      useExisting: SqlProductRepository,
    },
    {
      provide: PRODUCT_NOSQL_STORE,
      useExisting: NoSqlProductRepository,
    },
    {
      provide: SQL_PRODUCT_SERVICE_REGISTRY,
      useFactory: (store: ProductSqlStore): ProductServiceRegistry =>
        createServiceRegistry(
          SQL_PRODUCT_TARGET_IDS,
          (targetId) => new SqlProductService(store, targetId),
        ),
      inject: [PRODUCT_SQL_STORE],
    },
    {
      provide: NOSQL_PRODUCT_SERVICE_REGISTRY,
      useFactory: (store: ProductNoSqlStore): ProductServiceRegistry =>
        createServiceRegistry(
          NOSQL_PRODUCT_TARGET_IDS,
          (targetId) => new NoSqlProductService(store, targetId),
        ),
      inject: [PRODUCT_NOSQL_STORE],
    },
    {
      provide: SqlProductService,
      useFactory: (store: ProductSqlStore): SqlProductService =>
        new SqlProductService(
          store,
          readTargetFromEnvironment('SQL_PRODUCT_TARGET_ID', 'mysql'),
        ),
      inject: [PRODUCT_SQL_STORE],
    },
    {
      provide: NoSqlProductService,
      useFactory: (store: ProductNoSqlStore): NoSqlProductService =>
        new NoSqlProductService(
          store,
          readTargetFromEnvironment('NOSQL_PRODUCT_TARGET_ID', 'dynamodb'),
        ),
      inject: [PRODUCT_NOSQL_STORE],
    },
    {
      provide: CrudVerificationService,
      useFactory: (
        sqlStore: ProductSqlStore,
        noSqlStore: ProductNoSqlStore,
      ): CrudVerificationService => new CrudVerificationService(sqlStore, noSqlStore),
      inject: [PRODUCT_SQL_STORE, PRODUCT_NOSQL_STORE],
    },
  ],
  exports: [
    PRODUCT_SQL_STORE,
    PRODUCT_NOSQL_STORE,
    SqlProductService,
    NoSqlProductService,
    CrudVerificationService,
    SchemaProvisioner,
  ],
})
export class AppModule {}

/*
 * El aprovisionamiento no se ejecuta durante el bootstrap. Los recursos
 * locales los prepara infra-local y SchemaProvisioner queda disponible para
 * los flujos bajo demanda, de modo que una base apagada no impida que la API
 * termine de arrancar y quede escuchando peticiones.
 */

// === ARCHIVO: api/src/presentation/http/products.controller.ts ===
import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  ServiceUnavailableException,
} from '@nestjs/common';

import type { NoSqlProductService } from '../../application/services/nosql-product.service';
import type { SqlProductService } from '../../application/services/sql-product.service';
import type { Product as DomainProduct, ProductInput } from '../../domain/models/product.model';
import {
  CreateProductRequest,
  DeleteProductResponse,
  Product as ProductResponse,
  UpdateProductRequest,
} from './dto/product.dto';

export const SQL_PRODUCT_SERVICE_REGISTRY = 'SQL_PRODUCT_SERVICE_REGISTRY';
export const NOSQL_PRODUCT_SERVICE_REGISTRY = 'NOSQL_PRODUCT_SERVICE_REGISTRY';

export const SQL_PRODUCT_TARGET_IDS = ['mysql', 'postgresql', 'sqlserver'] as const;
export const NOSQL_PRODUCT_TARGET_IDS = ['dynamodb', 'mongodb'] as const;

export interface TargetProductService {
  create(input: ProductInput): Promise<DomainProduct>;
  findById(id: string): Promise<DomainProduct | null>;
  update(id: string, input: ProductInput): Promise<DomainProduct | null>;
  remove(id: string): Promise<boolean>;
}

export type ProductServiceRegistry = Readonly<Record<string, TargetProductService>>;

interface ResolvedProductService {
  readonly targetId: string;
  readonly service: TargetProductService;
}

/**
 * Controlador HTTP del CRUD de productos.
 *
 * Traduce cada petición a la pieza de aplicación correspondiente según el
 * targetId: el controlador no ejecuta reglas de persistencia por sí mismo,
 * solo resuelve el servicio del motor y devuelve la respuesta HTTP.
 */
@Controller('products')
export class ProductsController {
  constructor(
    @Inject(SQL_PRODUCT_SERVICE_REGISTRY)
    private readonly sqlServices: ProductServiceRegistry,
    @Inject(NOSQL_PRODUCT_SERVICE_REGISTRY)
    private readonly noSqlServices: ProductServiceRegistry,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() request: CreateProductRequest): Promise<ProductResponse> {
    const body = this.requireBody(request);
    const resolved = this.resolveProductService(body.targetId);
    const product = await resolved.service.create(this.toProductInput(body));

    return ProductResponse.fromDomain(product);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(
    @Param('id') productId: string,
    @Query('targetId') targetId?: string,
  ): Promise<ProductResponse> {
    const resolved = this.resolveProductService(targetId);
    const id = this.requireText(productId, 'id');
    const product = await resolved.service.findById(id);

    if (!product) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return ProductResponse.fromDomain(product);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') productId: string,
    @Body() request: UpdateProductRequest,
  ): Promise<ProductResponse> {
    const body = this.requireBody(request);
    const resolved = this.resolveProductService(body.targetId);
    const id = this.requireText(productId, 'id');
    const product = await resolved.service.update(id, this.toProductInput(body));

    if (!product) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return ProductResponse.fromDomain(product);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(
    @Param('id') productId: string,
    @Query('targetId') targetId?: string,
  ): Promise<DeleteProductResponse> {
    const resolved = this.resolveProductService(targetId);
    const id = this.requireText(productId, 'id');
    const deleted = await resolved.service.remove(id);

    if (!deleted) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return DeleteProductResponse.from(id, resolved.targetId, true);
  }

  private resolveProductService(rawTargetId: string | undefined): ResolvedProductService {
    const targetId = this.requireText(rawTargetId, 'targetId');

    if (this.isSqlTarget(targetId)) {
      return {
        targetId,
        service: this.requireService(this.sqlServices, targetId),
      };
    }

    if (this.isNoSqlTarget(targetId)) {
      return {
        targetId,
        service: this.requireService(this.noSqlServices, targetId),
      };
    }

    const allowedTargets = [...SQL_PRODUCT_TARGET_IDS, ...NOSQL_PRODUCT_TARGET_IDS].join(', ');
    throw new BadRequestException(
      `El targetId '${targetId}' no está soportado. Valores permitidos: ${allowedTargets}.`,
    );
  }

  private requireService(
    registry: ProductServiceRegistry,
    targetId: string,
  ): TargetProductService {
    const service = registry?.[targetId];

    if (!service) {
      throw new ServiceUnavailableException(
        `No hay un servicio de persistencia configurado para '${targetId}'.`,
      );
    }

    return service;
  }

  private isSqlTarget(targetId: string): boolean {
    return (SQL_PRODUCT_TARGET_IDS as readonly string[]).includes(targetId);
  }

  private isNoSqlTarget(targetId: string): boolean {
    return (NOSQL_PRODUCT_TARGET_IDS as readonly string[]).includes(targetId);
  }

  private toProductInput(request: CreateProductRequest | UpdateProductRequest): ProductInput {
    return {
      name: request.name,
      price: request.price,
      stock: request.stock,
    };
  }

  private requireBody<T extends object>(body: T | undefined): T {
    if (!body || typeof body !== 'object') {
      throw new BadRequestException('El cuerpo de la petición es obligatorio.');
    }

    return body;
  }

  private requireText(value: string | undefined, fieldName: string): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new BadRequestException(`El campo '${fieldName}' es obligatorio.`);
    }

    return value.trim();
  }

  private productNotFound(productId: string, targetId: string): NotFoundException {
    return new NotFoundException(
      `El producto '${productId}' no existe para el destino '${targetId}'.`,
    );
  }
}

// === ARCHIVO: api/src/presentation/http/verification.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Controller, Get, HttpCode, HttpStatus, Logger } from '@nestjs/common';

import { CrudVerificationService } from '../../application/services/crud-verification.service';
import {
  VerificationReport,
  VerificationTarget,
} from '../../domain/models/verification.model';

/**
 * Controlador HTTP de la verificación integral de persistencia.
 *
 * Expone GET /api/verification y delega en CrudVerificationService la
 * ejecución del ciclo CRUD por cada motor habilitado. La capa de presentación
 * solo traduce la petición al caso de uso y registra el resultado consolidado.
 */
@Controller('api/verification')
export class VerificationController {
  private readonly logger = new Logger(VerificationController.name);

  private readonly targets: VerificationTarget[] = [
    { id: 'mysql', engine: 'mysql', kind: 'sql' },
    { id: 'postgresql', engine: 'postgresql', kind: 'sql' },
    { id: 'sqlserver', engine: 'sqlserver', kind: 'sql' },
    { id: 'dynamodb', engine: 'dynamodb', kind: 'nosql' },
    { id: 'mongodb', engine: 'mongodb', kind: 'nosql' },
  ];

  constructor(
    private readonly crudVerificationService: CrudVerificationService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async verify(): Promise<VerificationReport> {
    throw new Error('TODO(reto): verify');
  }
}

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz para montar la aplicación.');
}

createRoot(rootElement).render(
  <StrictMode>
    <main>
      <h1>Reto de verificación</h1>
      <p>La aplicación está lista para comenzar.</p>
    </main>
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/models/verification.ts ===
/**
 * Representa un motor de persistencia incluido en la verificación.
 * Los valores son informativos: el cliente no reproduce reglas de acceso a datos.
 */
export interface VerificationTarget {
  id: string;
  engine: string;
  kind: string;
}

/**
 * Resultado de una operación CRUD ejecutada por la API sobre un motor concreto.
 */
export interface VerificationResult {
  targetId: string;
  operation: string;
  success: boolean;
  detail: string;
  durationMs: number;
}

/**
 * Contrato completo devuelto por GET /api/verification.
 */
export interface VerificationReport {
  generatedAt: string;
  successful: boolean;
  targets: VerificationTarget[];
  results: VerificationResult[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isVerificationTarget(value: unknown): value is VerificationTarget {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'string' &&
    typeof value.engine === 'string' &&
    typeof value.kind === 'string'
  );
}

export function isVerificationResult(value: unknown): value is VerificationResult {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.targetId === 'string' &&
    typeof value.operation === 'string' &&
    typeof value.success === 'boolean' &&
    typeof value.detail === 'string' &&
    isFiniteNumber(value.durationMs)
  );
}

/**
 * Valida la forma esencial de la respuesta antes de entregarla a la interfaz.
 * Los campos adicionales son tolerados para permitir extensiones compatibles.
 */
export function isVerificationReport(value: unknown): value is VerificationReport {
  if (!isRecord(value)) {
    return false;
  }

  const { generatedAt, successful, targets, results } = value;

  return (
    typeof generatedAt === 'string' &&
    typeof successful === 'boolean' &&
    Array.isArray(targets) &&
    targets.every(isVerificationTarget) &&
    Array.isArray(results) &&
    results.every(isVerificationResult)
  );
}

// === ARCHIVO: client/src/services/VerificationGateway.ts ===
import type { VerificationReport } from '../models/verification';

export type VerificationGatewayFailure = 'network' | 'http' | 'invalid-response';

/**
 * Error de la frontera de verificación. Permite que la interfaz distinga
 * problemas de red, respuestas HTTP fallidas y payloads incompatibles.
 */
export class VerificationGatewayError extends Error {
  readonly kind: VerificationGatewayFailure;
  readonly status?: number;
  readonly cause?: unknown;

  constructor(
    message: string,
    kind: VerificationGatewayFailure,
    status?: number,
    cause?: unknown,
  ) {
    super(message);
    this.name = 'VerificationGatewayError';
    this.kind = kind;
    this.status = status;
    this.cause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Puerto de salida utilizado por la feature. La capa de presentación depende
 * de esta abstracción y no conoce fetch, URLs ni detalles de serialización.
 */
export interface VerificationGateway {
  verifyCrud(): Promise<VerificationReport>;
}

// === ARCHIVO: client/src/services/HttpVerificationGateway.ts ===
import { isVerificationReport } from '../models/verification';
import type { VerificationReport } from '../models/verification';
import {
  VerificationGatewayError,
  type VerificationGateway,
} from './VerificationGateway';

const DEFAULT_API_BASE_URL = 'http://localhost:3000';
const VERIFICATION_PATH = '/api/verification';

/**
 * La variable es pública por definición y solo debe contener la URL del API.
 * Nunca debe utilizarse para transportar credenciales ni secretos.
 */
export function resolveApiBaseUrl(): string {
  const configuredUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;

  if (typeof configuredUrl === 'string' && configuredUrl.trim().length > 0) {
    return configuredUrl.trim();
  }

  return DEFAULT_API_BASE_URL;
}

function normalizeBaseUrl(baseUrl: string): string {
  const normalized = baseUrl.trim().replace(/\/+$/, '');
  return normalized.length > 0 ? normalized : DEFAULT_API_BASE_URL;
}

async function describeHttpError(response: Response): Promise<string> {
  const statusDescription = `La API respondió con estado ${response.status}${
    response.statusText ? ` (${response.statusText})` : ''
  }.`;

  try {
    const responseBody = (await response.text()).trim();

    if (responseBody.length === 0) {
      return statusDescription;
    }

    return `${statusDescription} ${responseBody.slice(0, 240)}`;
  } catch {
    return statusDescription;
  }
}

/**
 * Adaptador HTTP del puerto de verificación. Ejecuta exclusivamente la
 * operación pública del contrato y valida su respuesta antes de publicarla.
 */
export class HttpVerificationGateway implements VerificationGateway {
  private readonly baseUrl: string;
  private readonly fetcher: typeof fetch;

  constructor(baseUrl: string = resolveApiBaseUrl(), fetcher?: typeof fetch) {
    this.baseUrl = normalizeBaseUrl(baseUrl);
    this.fetcher = fetcher ?? globalThis.fetch.bind(globalThis);
  }

  async verifyCrud(): Promise<VerificationReport> {
    const endpoint = `${this.baseUrl}${VERIFICATION_PATH}`;
    let response: Response;

    try {
      response = await this.fetcher(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        cache: 'no-store',
      });
    } catch (error) {
      throw new VerificationGatewayError(
        'No fue posible comunicarse con la API de verificación. Comprueba que el servicio esté disponible.',
        'network',
        undefined,
        error,
      );
    }

    if (!response.ok) {
      const message = await describeHttpError(response);
      throw new VerificationGatewayError(message, 'http', response.status);
    }

    let payload: unknown;

    try {
      payload = await response.json();
    } catch (error) {
      throw new VerificationGatewayError(
        'La API respondió correctamente, pero el cuerpo no contiene JSON válido.',
        'invalid-response',
        response.status,
        error,
      );
    }

    if (!isVerificationReport(payload)) {
      throw new VerificationGatewayError(
        'La respuesta de la API no cumple el contrato de verificación esperado.',
        'invalid-response',
        response.status,
      );
    }

    return payload;
  }
}

export default HttpVerificationGateway;

// === ARCHIVO: client/src/features/verification/VerificationMatrix.tsx ===
import type {
  VerificationReport,
  VerificationResult,
  VerificationTarget,
} from '../../models/verification';

export interface VerificationMatrixProps {
  report: VerificationReport;
}

const OPERATION_LABELS: Record<string, string> = {
  createProduct: 'Crear producto',
  getProduct: 'Consultar producto',
  updateProduct: 'Actualizar producto',
  deleteProduct: 'Eliminar producto',
  verifyCrud: 'Verificación CRUD',
};

const dateFormatter = new Intl.DateTimeFormat('es', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

const durationFormatter = new Intl.NumberFormat('es', {
  maximumFractionDigits: 2,
});

function formatOperation(operation: string): string {
  const knownLabel = OPERATION_LABELS[operation];

  if (knownLabel) {
    return knownLabel;
  }

  if (operation.length === 0) {
    return 'Operación no especificada';
  }

  return operation.charAt(0).toUpperCase() + operation.slice(1);
}

function formatGeneratedAt(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

function formatDuration(result: VerificationResult): string {
  if (!Number.isFinite(result.durationMs)) {
    return 'No reportada';
  }

  return `${durationFormatter.format(result.durationMs)} ms`;
}

function findTarget(
  targetsById: Map<string, VerificationTarget>,
  targetId: string,
): VerificationTarget | undefined {
  return targetsById.get(targetId);
}

/**
 * Matriz puramente presentacional: recibe el reporte y no ejecuta efectos,
 * peticiones HTTP ni transformaciones del dominio.
 */
export function VerificationMatrix({ report }: VerificationMatrixProps) {
  const targetsById = new Map<string, VerificationTarget>(
    report.targets.map((target) => [target.id, target]),
  );
  const successfulResults = report.results.filter((result) => result.success).length;
  const totalResults = report.results.length;
  const resultSummary = `${successfulResults} de ${totalResults} ${
    totalResults === 1 ? 'operación exitosa' : 'operaciones exitosas'
  }`;

  return (
    <section
      className="verification-matrix"
      aria-label="Matriz de verificación de operaciones CRUD"
    >
      <header className="verification-matrix__header">
        <div>
          <p className="verification-matrix__eyebrow">
            Verificación extremo a extremo
          </p>
          <h2>
            {report.successful
              ? 'Los motores superaron la verificación'
              : 'La verificación requiere atención'}
          </h2>
        </div>
        <p className="verification-matrix__timestamp">
          Generado:{' '}
          <time dateTime={report.generatedAt}>
            {formatGeneratedAt(report.generatedAt)}
          </time>
        </p>
      </header>

      <div
        className={`verification-matrix__summary verification-matrix__summary--${
          report.successful ? 'success' : 'failure'
        }`}
        role="status"
      >
        <strong>
          {report.successful
            ? 'Verificación exitosa'
            : 'Verificación con fallos'}
        </strong>
        <span>{resultSummary}</span>
      </div>

      <div className="verification-matrix__table-container">
        <table className="verification-matrix__table">
          <caption>
            Resultados de creación, lectura, actualización y eliminación por
            motor de persistencia.
          </caption>
          <thead>
            <tr>
              <th scope="col">Motor</th>
              <th scope="col">Tipo</th>
              <th scope="col">Operación</th>
              <th scope="col">Estado</th>
              <th scope="col">Duración</th>
              <th scope="col">Detalle</th>
            </tr>
          </thead>
          <tbody>
            {report.results.length === 0 ? (
              <tr>
                <td colSpan={6} className="verification-matrix__empty">
                  La API no reportó operaciones para esta ejecución.
                </td>
              </tr>
            ) : (
              report.results.map((result, index) => {
                const target = findTarget(targetsById, result.targetId);
                const statusModifier = result.success ? 'success' : 'failure';

                return (
                  <tr
                    key={`${result.targetId}-${result.operation}-${index}`}
                    className={`verification-matrix__row verification-matrix__row--${statusModifier}`}
                  >
                    <td>
                      <span className="verification-matrix__engine">
                        {target?.engine ?? 'Motor no registrado'}
                      </span>
                      <small className="verification-matrix__target-id">
                        {target?.id ?? result.targetId}
                      </small>
                    </td>
                    <td>{target?.kind ?? 'No especificado'}</td>
                    <td>{formatOperation(result.operation)}</td>
                    <td>
                      <span
                        className={`verification-matrix__status verification-matrix__status--${statusModifier}`}
                      >
                        <span aria-hidden="true">
                          {result.success ? '✓' : '×'}
                        </span>
                        {result.success ? 'Exitosa' : 'Fallida'}
                      </span>
                    </td>
                    <td>
                      <data value={result.durationMs}>
                        {formatDuration(result)}
                      </data>
                    </td>
                    <td className="verification-matrix__detail">
                      {result.detail || 'Sin detalle adicional.'}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <p className="verification-matrix__footer">
        {report.targets.length}{' '}
        {report.targets.length === 1
          ? 'motor incluido'
          : 'motores incluidos'}{' '}
        en el reporte. Los estados siempre incluyen texto y no dependen
        exclusivamente del color.
      </p>
    </section>
  );
}

export default VerificationMatrix;

// === ARCHIVO: client/src/features/verification/CrudVerificationPanel.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useState } from 'react';
import type { VerificationReport } from '../../models/verification';
import type { VerificationGateway } from '../../services/VerificationGateway';
import { VerificationMatrix } from './VerificationMatrix';

type VerificationStatus = 'idle' | 'loading' | 'success' | 'error';

export function CrudVerificationPanel(props: { gateway: VerificationGateway }): JSX.Element {
  throw new Error('TODO(reto): CrudVerificationPanel');
}

// === ARCHIVO: client/src/styles.css ===
:root {
  color-scheme: light;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #17243b;
  background: #f3f6fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  --color-primary: #174ea6;
  --color-primary-dark: #103a80;
  --color-primary-soft: #e8f0fe;
  --color-success: #137333;
  --color-success-soft: #e6f4ea;
  --color-error: #b3261e;
  --color-error-soft: #fce8e6;
  --color-warning: #8a4b00;
  --color-warning-soft: #fff4df;
  --color-border: #d8e0ec;
  --color-muted: #5b687b;
  --color-surface: #ffffff;
  --shadow-panel: 0 1rem 2.5rem rgba(28, 48, 82, 0.08);
  --radius-panel: 1.25rem;
}

* {
  box-sizing: border-box;
}

html {
  min-width: 320px;
  min-height: 100%;
  background: #f3f6fb;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  background:
    radial-gradient(circle at top left, rgba(23, 78, 166, 0.09), transparent 32rem),
    linear-gradient(180deg, #f8faff 0%, #f3f6fb 100%);
}

button,
input,
select,
textarea {
  font: inherit;
}

button {
  touch-action: manipulation;
}

button,
a,
[tabindex] {
  -webkit-tap-highlight-color: transparent;
}

:focus-visible {
  outline: 3px solid #74a7f7;
  outline-offset: 3px;
}

#root {
  min-height: 100vh;
}

.crud-verification-panel,
.verification-panel,
.app-shell {
  width: min(1180px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 3rem 0 4rem;
}

.crud-verification-panel__header,
.verification-panel__header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.5rem 2rem;
  align-items: end;
  margin-bottom: 1.75rem;
}

.crud-verification-panel__heading,
.verification-panel__heading {
  max-width: 760px;
}

.crud-verification-panel__eyebrow,
.verification-panel__eyebrow,
.verification-matrix__eyebrow {
  margin: 0 0 0.55rem;
  color: var(--color-primary);
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.11em;
  line-height: 1.4;
  text-transform: uppercase;
}

.crud-verification-panel h1,
.verification-panel h1 {
  max-width: 820px;
  margin: 0;
  color: #12213a;
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  line-height: 1.06;
  letter-spacing: -0.035em;
}

.crud-verification-panel__description,
.verification-panel__description {
  max-width: 720px;
  margin: 1rem 0 0;
  color: var(--color-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.crud-verification-panel__actions,
.verification-panel__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.crud-verification-panel__action,
.verification-panel__action,
.crud-verification-panel button[type="button"],
.verification-panel button[type="button"] {
  display: inline-flex;
  min-height: 2.9rem;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.75rem 1.15rem;
  border: 1px solid var(--color-primary);
  border-radius: 0.7rem;
  color: #ffffff;
  background: var(--color-primary);
  box-shadow: 0 0.35rem 0.9rem rgba(23, 78, 166, 0.2);
  font-weight: 750;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease, transform 160ms ease;
}

.crud-verification-panel__action:hover:not(:disabled),
.verification-panel__action:hover:not(:disabled),
.crud-verification-panel button[type="button"]:hover:not(:disabled),
.verification-panel button[type="button"]:hover:not(:disabled) {
  border-color: var(--color-primary-dark);
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}

.crud-verification-panel__action:active:not(:disabled),
.verification-panel__action:active:not(:disabled) {
  transform: translateY(0);
}

.crud-verification-panel button:disabled,
.verification-panel button:disabled {
  border-color: #9aa9bd;
  background: #9aa9bd;
  box-shadow: none;
  cursor: wait;
  opacity: 0.82;
}

.crud-verification-panel button[aria-busy="true"]::before {
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #ffffff;
  border-radius: 50%;
  content: "";
  animation: crud-verification-spin 700ms linear infinite;
}

.crud-verification-panel__status,
.verification-panel__status {
  min-height: 1.5rem;
  margin: 0 0 1rem;
  color: var(--color-muted);
  font-size: 0.94rem;
  font-weight: 650;
  line-height: 1.55;
}

.crud-verification-panel__status[data-state="loading"],
.verification-panel__status[data-state="loading"] {
  color: var(--color-primary-dark);
}

.crud-verification-panel__error,
.verification-panel__error,
.crud-verification-panel__alert,
.verification-panel__alert {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.75rem;
  align-items: start;
  margin: 0 0 1.25rem;
  padding: 1rem 1.1rem;
  border: 1px solid #f1b8b3;
  border-left: 0.3rem solid var(--color-error);
  border-radius: 0.75rem;
  color: #7d1d18;
  background: var(--color-error-soft);
  line-height: 1.55;
}

.crud-verification-panel__error::before,
.verification-panel__error::before,
.crud-verification-panel__alert::before,
.verification-panel__alert::before {
  display: inline-grid;
  width: 1.45rem;
  height: 1.45rem;
  place-items: center;
  border-radius: 50%;
  color: #ffffff;
  background: var(--color-error);
  content: "!";
  font-size: 0.85rem;
  font-weight: 900;
}

.crud-verification-panel__error p,
.verification-panel__error p,
.crud-verification-panel__alert p,
.verification-panel__alert p {
  margin: 0;
}

.crud-verification-panel__empty,
.verification-panel__empty {
  padding: 2rem;
  border: 1px dashed #aebcd0;
  border-radius: var(--radius-panel);
  color: var(--color-muted);
  background: rgba(255, 255, 255, 0.72);
  text-align: center;
  line-height: 1.65;
}

.verification-matrix {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-panel);
  background: var(--color-surface);
  box-shadow: var(--shadow-panel);
}

.verification-matrix__header {
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  justify-content: space-between;
  padding: 1.5rem 1.6rem;
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(135deg, #ffffff 0%, #f7faff 100%);
}

.verification-matrix__header h2 {
  margin: 0;
  color: #15243d;
  font-size: clamp(1.3rem, 2.5vw, 1.75rem);
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.verification-matrix__generated-at,
.verification-matrix__timestamp,
.verification-matrix__meta {
  margin: 0.55rem 0 0;
  color: var(--color-muted);
  font-size: 0.85rem;
  line-height: 1.5;
}

.verification-matrix__overall {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 800;
  line-height: 1.3;
}

.verification-matrix__overall--success,
.verification-matrix__overall[data-successful="true"] {
  border-color: #b7dfc2;
  color: var(--color-success);
  background: var(--color-success-soft);
}

.verification-matrix__overall--failure,
.verification-matrix__overall--error,
.verification-matrix__overall[data-successful="false"] {
  border-color: #f1b8b3;
  color: var(--color-error);
  background: var(--color-error-soft);
}

.verification-matrix__summary,
.verification-matrix__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  padding: 1.1rem 1.6rem;
  border-bottom: 1px solid var(--color-border);
  background: #fbfcfe;
}

.verification-matrix__summary-item,
.verification-matrix__stat {
  min-width: 0;
  padding: 0.9rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  background: #ffffff;
}

.verification-matrix__summary-value,
.verification-matrix__stat-value {
  display: block;
  color: #17243b;
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.2;
}

.verification-matrix__summary-label,
.verification-matrix__stat-label {
  display: block;
  margin-top: 0.25rem;
  color: var(--color-muted);
  font-size: 0.8rem;
  line-height: 1.4;
}

.verification-matrix__table-wrapper,
.verification-matrix__table-container,
.verification-matrix__scroll-container {
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scrollbar-color: #9aabc1 transparent;
  scrollbar-width: thin;
}

.verification-matrix table {
  width: 100%;
  min-width: 760px;
  border-spacing: 0;
  border-collapse: separate;
  text-align: left;
}

.verification-matrix caption {
  padding: 1.15rem 1.6rem 0.85rem;
  color: #263750;
  font-size: 0.93rem;
  font-weight: 700;
  line-height: 1.5;
  text-align: left;
}

.verification-matrix thead th {
  padding: 0.8rem 1rem;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  color: #43526a;
  background: #f5f8fc;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.045em;
  line-height: 1.4;
  text-transform: uppercase;
  white-space: nowrap;
}

.verification-matrix th:first-child,
.verification-matrix td:first-child {
  padding-left: 1.6rem;
}

.verification-matrix th:last-child,
.verification-matrix td:last-child {
  padding-right: 1.6rem;
}

.verification-matrix tbody th,
.verification-matrix tbody td {
  padding: 1rem;
  border-bottom: 1px solid #e8edf4;
  vertical-align: top;
  font-size: 0.9rem;
  line-height: 1.5;
}

.verification-matrix tbody tr:last-child th,
.verification-matrix tbody tr:last-child td {
  border-bottom: 0;
}

.verification-matrix tbody tr {
  transition: background-color 140ms ease;
}

.verification-matrix tbody tr:hover {
  background: #f8faff;
}

.verification-matrix__engine,
.verification-matrix__target {
  min-width: 10rem;
}

.verification-matrix__engine-name,
.verification-matrix__target-name {
  display: block;
  color: #1a2a43;
  font-weight: 800;
}

.verification-matrix__engine-meta,
.verification-matrix__target-meta {
  display: block;
  margin-top: 0.2rem;
  color: var(--color-muted);
  font-size: 0.78rem;
}

.verification-matrix__operation {
  font-weight: 700;
  white-space: nowrap;
}

.verification-matrix__status,
.verification-matrix__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.34rem 0.6rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 800;
  line-height: 1.25;
  white-space: nowrap;
}

.verification-matrix__status::before,
.verification-matrix__badge::before {
  display: inline-grid;
  width: 1.05rem;
  height: 1.05rem;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  content: "•";
  font-size: 0.72rem;
  font-weight: 900;
}

.verification-matrix__status--success,
.verification-matrix__badge--success,
.verification-matrix__status--ok,
.verification-matrix__badge--ok,
.verification-matrix__status[data-success="true"],
.verification-matrix__badge[data-success="true"] {
  border-color: #b7dfc2;
  color: var(--color-success);
  background: var(--color-success-soft);
}

.verification-matrix__status--success::before,
.verification-matrix__badge--success::before,
.verification-matrix__status--ok::before,
.verification-matrix__badge--ok::before,
.verification-matrix__status[data-success="true"]::before,
.verification-matrix__badge[data-success="true"]::before {
  color: #ffffff;
  background: var(--color-success);
  content: "✓";
}

.verification-matrix__status--failure,
.verification-matrix__status--error,
.verification-matrix__badge--failure,
.verification-matrix__badge--error,
.verification-matrix__status[data-success="false"],
.verification-matrix__badge[data-success="false"] {
  border-color: #f1b8b3;
  color: var(--color-error);
  background: var(--color-error-soft);
}

.verification-matrix__status--failure::before,
.verification-matrix__status--error::before,
.verification-matrix__badge--failure::before,
.verification-matrix__badge--error::before,
.verification-matrix__status[data-success="false"]::before,
.verification-matrix__badge[data-success="false"]::before {
  color: #ffffff;
  background: var(--color-error);
  content: "×";
}

.verification-matrix__cell--success {
  background: rgba(230, 244, 234, 0.42);
}

.verification-matrix__cell--failure,
.verification-matrix__cell--error {
  background: rgba(252, 232, 230, 0.48);
}

.verification-matrix__detail {
  min-width: 15rem;
  max-width: 32rem;
  color: #43526a;
  overflow-wrap: anywhere;
}

.verification-matrix__duration {
  color: #34445c;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.verification-matrix__empty {
  padding: 2.5rem 1.6rem;
  color: var(--color-muted);
  text-align: center;
  line-height: 1.6;
}

.verification-matrix__footer {
  padding: 0.9rem 1.6rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
  background: #fbfcfe;
  font-size: 0.8rem;
  line-height: 1.5;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@keyframes crud-verification-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 760px) {
  .crud-verification-panel,
  .verification-panel,
  .app-shell {
    width: min(100% - 1.25rem, 1180px);
    padding: 1.75rem 0 2.5rem;
  }

  .crud-verification-panel__header,
  .verification-panel__header {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.1rem;
    margin-bottom: 1.25rem;
  }

  .crud-verification-panel__actions,
  .verification-panel__actions {
    width: 100%;
  }

  .verification-matrix__header {
    flex-direction: column;
    padding: 1.2rem;
  }

  .verification-matrix__summary,
  .verification-matrix__stats {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.55rem;
    padding: 0.85rem;
  }

  .verification-matrix__summary-item,
  .verification-matrix__stat {
    padding: 0.7rem;
  }

  .verification-matrix__summary-value,
  .verification-matrix__stat-value {
    font-size: 1.2rem;
  }

  .verification-matrix__summary-label,
  .verification-matrix__stat-label {
    font-size: 0.72rem;
  }

  .verification-matrix table {
    min-width: 680px;
  }

  .verification-matrix caption {
    padding-right: 1.2rem;
    padding-left: 1.2rem;
  }
}

@media (max-width: 480px) {
  .crud-verification-panel__action,
  .verification-panel__action,
  .crud-verification-panel button[type="button"],
  .verification-panel button[type="button"] {
    width: 100%;
  }

  .crud-verification-panel__description,
  .verification-panel__description {
    font-size: 0.94rem;
  }

  .verification-matrix {
    border-radius: 0.9rem;
  }

  .verification-matrix__summary,
  .verification-matrix__stats {
    grid-template-columns: minmax(0, 1fr);
  }

  .verification-matrix__summary-item,
  .verification-matrix__stat {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }

  .verification-matrix__summary-label,
  .verification-matrix__stat-label {
    margin-top: 0;
    text-align: right;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

@media (forced-colors: active) {
  .verification-matrix,
  .verification-matrix__summary-item,
  .verification-matrix__stat,
  .verification-matrix__status,
  .verification-matrix__badge,
  .crud-verification-panel__error,
  .verification-panel__error {
    border: 1px solid CanvasText;
  }
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s
  mongo:
    image: "mongo:7.0.14"
    ports:
      - "127.0.0.1:27017:27017"
    environment:
      MONGO_INITDB_DATABASE: "app"
    volumes:
      - "./infra-local/mongo/init.js:/docker-entrypoint-initdb.d/init.js:ro"
    healthcheck:
      test: ["CMD","mongosh","--quiet","--eval","db.adminCommand('ping').ok"]
      interval: 10s
      timeout: 10s
      retries: 10
      start_period: 20s
  mysql:
    image: "mysql:8.4.2"
    ports:
      - "127.0.0.1:3306:3306"
    environment:
      MYSQL_ROOT_PASSWORD: "local-dev-only"
      MYSQL_DATABASE: "app"
      MYSQL_USER: "app"
      MYSQL_PASSWORD: "local-dev-only"
    volumes:
      - "./infra-local/mysql/init.sql:/docker-entrypoint-initdb.d/init.sql:ro"
    healthcheck:
      test: ["CMD-SHELL","mysqladmin ping -h 127.0.0.1 -uroot -plocal-dev-only --silent"]
      interval: 10s
      timeout: 5s
      retries: 12
      start_period: 30s
  postgres:
    image: "postgres:16.4-alpine"
    ports:
      - "127.0.0.1:5432:5432"
    environment:
      POSTGRES_USER: "app"
      POSTGRES_PASSWORD: "local-dev-only"
      POSTGRES_DB: "app"
    volumes:
      - "./infra-local/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql:ro"
    healthcheck:
      test: ["CMD-SHELL","pg_isready -U app -d app"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 10s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |
| MongoDB | `mongo:7.0.14` | 27017 |
| MySQL | `mysql:8.4.2` | 3306 |
| PostgreSQL | `postgres:16.4-alpine` | 5432 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `DYNAMODB_TABLE` (pk `id`), `ResourceNotFoundException` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "DYNAMODB_TABLE" "id"
create_table "ResourceNotFoundException" "id"


// === ARCHIVO: infra-local/mongo/init.js ===
// Se ejecuta una sola vez al crear el volumen de MongoDB (docker-entrypoint-initdb.d).
db = db.getSiblingDB('app');
db.createCollection('items');
db.items.createIndex({ name: 1 });


// === ARCHIVO: infra-local/mysql/init.sql ===
-- DDL de ejemplo; se ejecuta al crear el volumen de MySQL. Ajustalo a tu modelo.
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);


// === ARCHIVO: infra-local/postgres/init.sql ===
-- DDL de ejemplo; se ejecuta al crear el volumen de PostgreSQL. Ajustalo a tu modelo.
CREATE TABLE IF NOT EXISTS items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

```
