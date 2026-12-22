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