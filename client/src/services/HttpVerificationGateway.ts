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