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