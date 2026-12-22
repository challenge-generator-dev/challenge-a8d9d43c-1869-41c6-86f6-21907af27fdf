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