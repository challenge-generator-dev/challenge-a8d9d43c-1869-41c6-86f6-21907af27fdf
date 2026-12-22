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