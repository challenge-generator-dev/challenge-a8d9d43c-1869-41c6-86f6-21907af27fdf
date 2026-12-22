# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD en bases de datos SQL y NoSQL**.

| | |
|---|---|
| Tema | Construye operaciones CRUD en Bases de Datos SQL y NoSQL |
| Nivel | trainee-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript / NestJS 11 |
| Patron arquitectonico | Capas con núcleo de aplicación y puertos/adaptadores: modelos y servicios independientes, adaptadores de persistencia SQL y NoSQL, y controladores HTTP de entrada. |
| Tiempo estimado | 12 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1195.0
- @aws-sdk/lib-dynamodb 3.1195.0
- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- class-transformer 0.5.1
- class-validator 0.15.1
- mongodb 8.0.0
- mssql 12.8.9
- mysql2 3.27.0
- pg 8.23.1
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración del entorno y creación de la estructura de datos**: Aprovisionador ejecutable e idempotente de la estructura de products, acompañado de las pruebas que comprueban sus definiciones para los cinco motores.
- **Fase 2 — Implementación de operaciones CRUD en bases de datos SQL**: Código fuente que implementa las operaciones CRUD en bases de datos SQL.
- **Fase 3 — Implementación de operaciones CRUD en bases de datos NoSQL**: Código fuente que implementa las operaciones CRUD en bases de datos NoSQL.
- **Fase 4 — Pruebas y validación de las operaciones CRUD**: Servicio de verificación CRUD, consola de validación y suite que combina pruebas aisladas con integración local y reporta resultados por motor y operación.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/infrastructure/schema/schema-provisioner.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/services/sql-product.service.ts` — La pieza p2 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/sql/sql-product.repository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/services/nosql-product.service.ts` — La pieza p4 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/nosql/nosql-product.repository.ts` — La pieza p5 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/application/services/crud-verification.service.ts` — La pieza p6 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/presentation/http/verification.controller.ts` — absorbida: fuga de la pieza p6
- [ ] `client/src/features/verification/CrudVerificationPanel.tsx` — La pieza p7 (fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (44)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/domain/models/product.model.ts`
- `api/src/domain/models/database.model.ts`
- `api/src/domain/models/verification.model.ts`
- `api/src/domain/ports/product-sql.store.ts`
- `api/src/domain/ports/product-nosql.store.ts`
- `api/src/config/database.config.ts`
- `api/src/infrastructure/schema/schema-provisioner.ts`
- `api/src/application/services/sql-product.service.ts`
- `api/src/infrastructure/sql/sql-product.repository.ts`
- `api/src/application/services/nosql-product.service.ts`
- `api/src/infrastructure/nosql/nosql-product.repository.ts`
- `api/src/application/services/crud-verification.service.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/acceptance/f4.test.ts`
- `api/src/infrastructure/sql/sql.client.ts`
- `api/src/infrastructure/nosql/dynamodb.client.ts`
- `api/src/infrastructure/nosql/mongodb.client.ts`
- `api/src/presentation/http/dto/product.dto.ts`
- `api/src/main.ts`
- `api/src/app.module.ts`
- `api/src/presentation/http/products.controller.ts`
- `api/src/presentation/http/verification.controller.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/models/verification.ts`
- `client/src/services/VerificationGateway.ts`
- `client/src/services/HttpVerificationGateway.ts`
- `client/src/features/verification/VerificationMatrix.tsx`
- `client/src/features/verification/CrudVerificationPanel.tsx`
- `client/src/styles.css`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`
- `infra-local/mongo/init.js`
- `infra-local/mysql/init.sql`
- `infra-local/postgres/init.sql`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src` (presente)
- `api/src/config` (presente)
- `api/src/domain/models` (presente)
- `api/src/domain/ports` (presente)
- `api/src/application/services` (presente)
- `api/src/infrastructure/sql` (presente)
- `api/src/infrastructure/nosql` (presente)
- `api/src/infrastructure/schema` (presente)
- `api/src/presentation/http` (presente)
- `api/src/presentation/http/dto` (presente)
- `client` (presente)
- `client/src` (presente)
- `client/src/models` (presente)
- `client/src/services` (presente)
- `client/src/features/verification` (presente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Capas con núcleo de aplicación y puertos/adaptadores: modelos y servicios independientes, adaptadores de persistencia SQL y NoSQL, y controladores HTTP de entrada.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Trainee L2
- Brecha que el reto ataca: Construye operaciones básicas, como crear, obtener, actualizar y eliminar (CRUD), en bases de datos SQL o NoSQL utilizando definición y manipulación de datos (DDL y DML)

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
