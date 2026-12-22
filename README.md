# Implementación de operaciones CRUD en bases de datos SQL y NoSQL

El sistema debe permitir la creación, lectura, actualización y eliminación de registros en bases de datos SQL (MySQL, PostgreSQL, SQL Server) y NoSQL (DynamoDB, MongoDB). Cada operación debe ser verificable y consistente con las reglas del dominio de la banca y fintech.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| **Nivel** | trainee-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del entorno y creación de la estructura de datos

**Objetivo:** Establecer el entorno de desarrollo y crear la estructura básica de las bases de datos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Sustituye la documentación manual del entorno por una definición versionada y ejecutable; el entorno local sigue siendo soporte y no se evalúa como una pieza.
- Implementa SchemaProvisioner como única pieza de aprovisionamiento, con clientes reemplazables por dobles.
- Demuestra el resultado con los casos de creación SQL, creación NoSQL e idempotencia.

**Entregable:** Aprovisionador ejecutable e idempotente de la estructura de products, acompañado de las pruebas que comprueban sus definiciones para los cinco motores.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que cada base de datos tiene sus propias sintaxis y comandos para crear tablas y colecciones.

</details>

### Fase 2: Implementación de operaciones CRUD en bases de datos SQL

**Objetivo:** Implementar operaciones de creación, lectura, actualización y eliminación en bases de datos SQL.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa las operaciones CRUD para las tablas creadas en la fase anterior.
- Asegúrate de que las operaciones sean idempotentes y consistentes con las reglas del dominio.

**Entregable:** Código fuente que implementa las operaciones CRUD en bases de datos SQL.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda manejar correctamente las transacciones para asegurar la consistencia de los datos.

</details>

### Fase 3: Implementación de operaciones CRUD en bases de datos NoSQL

**Objetivo:** Implementar operaciones de creación, lectura, actualización y eliminación en bases de datos NoSQL.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa las operaciones CRUD para las colecciones creadas en la fase 1.
- Asegúrate de que las operaciones sean idempotentes y consistentes con las reglas del dominio.

**Entregable:** Código fuente que implementa las operaciones CRUD en bases de datos NoSQL.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las bases de datos NoSQL pueden tener diferentes modelos de datos y consultas que las bases de datos SQL.

</details>

### Fase 4: Pruebas y validación de las operaciones CRUD

**Objetivo:** Realizar pruebas unitarias y de integración para validar las operaciones CRUD implementadas.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- No conviertas un archivo de pruebas en una pieza: los comportamientos verificables permanecen en acceptanceCases.
- Implementa CrudVerificationService sobre los puertos de almacenamiento y CrudVerificationPanel sobre VerificationGateway.
- Ejecuta la suite con dobles para aislar fallos y con el entorno local para comprobar la integración de los cinco motores.

**Entregable:** Servicio de verificación CRUD, consola de validación y suite que combina pruebas aisladas con integración local y reporta resultados por motor y operación.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las pruebas deben cubrir tanto los casos felices como los casos borde y de error.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en el manejo de bases de datos?
- **paraQueSirve**: ¿Para qué sirven las operaciones CRUD en el contexto de una aplicación de banca y fintech?
- **comoSeUsa**: ¿Cómo se implementan las operaciones CRUD en bases de datos SQL y NoSQL?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de operaciones CRUD en diferentes tipos de bases de datos?

## Criterios de Evaluacion

- Configuración correcta del entorno de desarrollo y creación de la estructura de datos.
- Implementación correcta de operaciones CRUD en bases de datos SQL.
- Implementación correcta de operaciones CRUD en bases de datos NoSQL.
- Pruebas unitarias y de integración que validan las operaciones CRUD implementadas.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración del entorno y creación de la estructura de datos | definición ejecutable e idempotente de estructuras SQL y NoSQL | `api/src/infrastructure/schema/schema-provisioner.ts:SchemaProvisioner` | El aprovisionamiento crea la estructura de products en MySQL, PostgreSQL, SQL Server, DynamoDB y MongoDB, y puede repetirse sin duplicarla.; Las pruebas comprueban la clave, los campos y las definiciones específicas de cada motor sin requerir conexiones reales. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD en bases de datos SQL | coordinación y validación de casos de uso CRUD relacionales | `api/src/application/services/sql-product.service.ts:SqlProductService` | Un producto puede crearse, consultarse, actualizarse y eliminarse en MySQL, PostgreSQL y SQL Server.; Las escrituras y lecturas usan DML parametrizado, y los productos inexistentes se distinguen de los fallos del cliente. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD en bases de datos SQL | manipulación DML parametrizada y mapeo relacional | `api/src/infrastructure/sql/sql-product.repository.ts:SqlProductRepository` | Un producto puede crearse, consultarse, actualizarse y eliminarse en MySQL, PostgreSQL y SQL Server.; Las escrituras y lecturas usan DML parametrizado, y los productos inexistentes se distinguen de los fallos del cliente. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Implementación de operaciones CRUD en bases de datos NoSQL | coordinación y validación de casos de uso CRUD NoSQL | `api/src/application/services/nosql-product.service.ts:NoSqlProductService` | Un producto puede crearse, consultarse, actualizarse y eliminarse en DynamoDB y MongoDB usando id como clave.; Las validaciones ocurren antes de persistir y las operaciones sobre productos ausentes devuelven un resultado controlado. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Implementación de operaciones CRUD en bases de datos NoSQL | persistencia documental y clave-valor mediante clientes NoSQL | `api/src/infrastructure/nosql/nosql-product.repository.ts:NoSqlProductRepository` | Un producto puede crearse, consultarse, actualizarse y eliminarse en DynamoDB y MongoDB usando id como clave.; Las validaciones ocurren antes de persistir y las operaciones sobre productos ausentes devuelven un resultado controlado. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f4 — Pruebas y validación de las operaciones CRUD | orquestación de verificación y reporte de fallos por motor y operación | `api/src/application/services/crud-verification.service.ts:CrudVerificationService` | La verificación distingue el resultado de crear, consultar, actualizar y eliminar para cada motor y conserva el detalle de cualquier fallo.; La suite combina pruebas unitarias con dobles y pruebas de integración local, y la consola presenta el resultado sin bloquearse ante errores. | `api/src/acceptance/f4.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f4.test.ts` |
| f4 — Pruebas y validación de las operaciones CRUD | presentación de estados y resultados de una verificación | `client/src/features/verification/CrudVerificationPanel.tsx:CrudVerificationPanel` | La verificación distingue el resultado de crear, consultar, actualizar y eliminar para cada motor y conserva el detalle de cualquier fallo.; La suite combina pruebas unitarias con dobles y pruebas de integración local, y la consola presenta el resultado sin bloquearse ante errores. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
