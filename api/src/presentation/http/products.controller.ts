import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
  ServiceUnavailableException,
} from '@nestjs/common';

import type { NoSqlProductService } from '../../application/services/nosql-product.service';
import type { SqlProductService } from '../../application/services/sql-product.service';
import type { Product as DomainProduct, ProductInput } from '../../domain/models/product.model';
import {
  CreateProductRequest,
  DeleteProductResponse,
  Product as ProductResponse,
  UpdateProductRequest,
} from './dto/product.dto';

export const SQL_PRODUCT_SERVICE_REGISTRY = 'SQL_PRODUCT_SERVICE_REGISTRY';
export const NOSQL_PRODUCT_SERVICE_REGISTRY = 'NOSQL_PRODUCT_SERVICE_REGISTRY';

export const SQL_PRODUCT_TARGET_IDS = ['mysql', 'postgresql', 'sqlserver'] as const;
export const NOSQL_PRODUCT_TARGET_IDS = ['dynamodb', 'mongodb'] as const;

export interface TargetProductService {
  create(input: ProductInput): Promise<DomainProduct>;
  findById(id: string): Promise<DomainProduct | null>;
  update(id: string, input: ProductInput): Promise<DomainProduct | null>;
  remove(id: string): Promise<boolean>;
}

export type ProductServiceRegistry = Readonly<Record<string, TargetProductService>>;

interface ResolvedProductService {
  readonly targetId: string;
  readonly service: TargetProductService;
}

/**
 * Controlador HTTP del CRUD de productos.
 *
 * Traduce cada petición a la pieza de aplicación correspondiente según el
 * targetId: el controlador no ejecuta reglas de persistencia por sí mismo,
 * solo resuelve el servicio del motor y devuelve la respuesta HTTP.
 */
@Controller('products')
export class ProductsController {
  constructor(
    @Inject(SQL_PRODUCT_SERVICE_REGISTRY)
    private readonly sqlServices: ProductServiceRegistry,
    @Inject(NOSQL_PRODUCT_SERVICE_REGISTRY)
    private readonly noSqlServices: ProductServiceRegistry,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() request: CreateProductRequest): Promise<ProductResponse> {
    const body = this.requireBody(request);
    const resolved = this.resolveProductService(body.targetId);
    const product = await resolved.service.create(this.toProductInput(body));

    return ProductResponse.fromDomain(product);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(
    @Param('id') productId: string,
    @Query('targetId') targetId?: string,
  ): Promise<ProductResponse> {
    const resolved = this.resolveProductService(targetId);
    const id = this.requireText(productId, 'id');
    const product = await resolved.service.findById(id);

    if (!product) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return ProductResponse.fromDomain(product);
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') productId: string,
    @Body() request: UpdateProductRequest,
  ): Promise<ProductResponse> {
    const body = this.requireBody(request);
    const resolved = this.resolveProductService(body.targetId);
    const id = this.requireText(productId, 'id');
    const product = await resolved.service.update(id, this.toProductInput(body));

    if (!product) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return ProductResponse.fromDomain(product);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(
    @Param('id') productId: string,
    @Query('targetId') targetId?: string,
  ): Promise<DeleteProductResponse> {
    const resolved = this.resolveProductService(targetId);
    const id = this.requireText(productId, 'id');
    const deleted = await resolved.service.remove(id);

    if (!deleted) {
      throw this.productNotFound(id, resolved.targetId);
    }

    return DeleteProductResponse.from(id, resolved.targetId, true);
  }

  private resolveProductService(rawTargetId: string | undefined): ResolvedProductService {
    const targetId = this.requireText(rawTargetId, 'targetId');

    if (this.isSqlTarget(targetId)) {
      return {
        targetId,
        service: this.requireService(this.sqlServices, targetId),
      };
    }

    if (this.isNoSqlTarget(targetId)) {
      return {
        targetId,
        service: this.requireService(this.noSqlServices, targetId),
      };
    }

    const allowedTargets = [...SQL_PRODUCT_TARGET_IDS, ...NOSQL_PRODUCT_TARGET_IDS].join(', ');
    throw new BadRequestException(
      `El targetId '${targetId}' no está soportado. Valores permitidos: ${allowedTargets}.`,
    );
  }

  private requireService(
    registry: ProductServiceRegistry,
    targetId: string,
  ): TargetProductService {
    const service = registry?.[targetId];

    if (!service) {
      throw new ServiceUnavailableException(
        `No hay un servicio de persistencia configurado para '${targetId}'.`,
      );
    }

    return service;
  }

  private isSqlTarget(targetId: string): boolean {
    return (SQL_PRODUCT_TARGET_IDS as readonly string[]).includes(targetId);
  }

  private isNoSqlTarget(targetId: string): boolean {
    return (NOSQL_PRODUCT_TARGET_IDS as readonly string[]).includes(targetId);
  }

  private toProductInput(request: CreateProductRequest | UpdateProductRequest): ProductInput {
    return {
      name: request.name,
      price: request.price,
      stock: request.stock,
    };
  }

  private requireBody<T extends object>(body: T | undefined): T {
    if (!body || typeof body !== 'object') {
      throw new BadRequestException('El cuerpo de la petición es obligatorio.');
    }

    return body;
  }

  private requireText(value: string | undefined, fieldName: string): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new BadRequestException(`El campo '${fieldName}' es obligatorio.`);
    }

    return value.trim();
  }

  private productNotFound(productId: string, targetId: string): NotFoundException {
    return new NotFoundException(
      `El producto '${productId}' no existe para el destino '${targetId}'.`,
    );
  }
}