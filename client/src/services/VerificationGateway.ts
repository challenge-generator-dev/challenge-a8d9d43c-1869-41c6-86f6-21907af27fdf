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