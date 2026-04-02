import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
  import { Observable, from } from 'rxjs';
  import type { IUnitOfWork } from '../interfaces/unit-of-work.interface';
  import {
    TransactionalOptions,
    TRANSACTIONAL_METADATA_KEY,
  } from '../decorators/transactional.decorator';

@Injectable()
export class TransactionalInterceptor implements NestInterceptor {
  constructor(private readonly unitOfWork: IUnitOfWork) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const handler = context.getHandler();
    const options: TransactionalOptions = Reflect.getMetadata(
      TRANSACTIONAL_METADATA_KEY,
      handler,
    );

    if (!options) {
      return next.handle();
    }

    return from(this.executeInTransaction(next, options));
  }

  private async executeInTransaction(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    const { propagation = 'REQUIRED' } = options;

    switch (propagation) {
      case 'REQUIRED':
        return this.handleRequired(next, options);
      case 'REQUIRES_NEW':
        return this.handleRequiresNew(next, options);
      case 'SUPPORTS':
        return this.handleSupports(next, options);
      case 'MANDATORY':
        return this.handleMandatory(next, options);
      case 'NEVER':
        return this.handleNever(next, options);
      case 'NOT_SUPPORTED':
        return this.handleNotSupported(next, options);
      default:
        return this.handleRequired(next, options);
    }
  }

  private async handleRequired(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    if (this.unitOfWork.hasActiveTransaction()) {
      const result = await next.handle().toPromise();
      return result;
    }

    return this.unitOfWork.execute(async () => {
      const result = await next.handle().toPromise();
      return result;
    });
  }

  private async handleRequiresNew(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    return this.unitOfWork.execute(async () => {
      const result = await next.handle().toPromise();
      return result;
    });
  }

  private async handleSupports(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    if (this.unitOfWork.hasActiveTransaction()) {
      return next.handle().toPromise();
    }
    return next.handle().toPromise();
  }

  private async handleMandatory(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    if (!this.unitOfWork.hasActiveTransaction()) {
      throw new Error('No existe una transacción activa (propagación MANDATORY)');
    }
    return next.handle().toPromise();
  }

  private async handleNever(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    if (this.unitOfWork.hasActiveTransaction()) {
      throw new Error('No se permite transacción activa (propagación NEVER)');
    }
    return next.handle().toPromise();
  }

  private async handleNotSupported(
    next: CallHandler,
    options: TransactionalOptions,
  ): Promise<unknown> {
    return next.handle().toPromise();
  }
}
