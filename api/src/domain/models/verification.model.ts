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