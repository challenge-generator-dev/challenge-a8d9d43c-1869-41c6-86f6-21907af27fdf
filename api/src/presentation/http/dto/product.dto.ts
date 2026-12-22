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