import { Inject } from '@nestjs/common';
import { UNIT_OF_WORK } from '../interfaces/unit-of-work.interface';

export const TRANSACTIONAL_METADATA_KEY = Symbol('transactional');

export interface TransactionalOptions {
  propagation?:
    | 'REQUIRED'
    | 'REQUIRES_NEW'
    | 'SUPPORTS'
    | 'MANDATORY'
    | 'NEVER'
    | 'NOT_SUPPORTED';
  isolation?:
    | 'DEFAULT'
    | 'READ_UNCOMMITTED'
    | 'READ_COMMITTED'
    | 'REPEATABLE_READ'
    | 'SERIALIZABLE';
  timeout?: number;
  noRollbackFor?: Array<new (...args: unknown[]) => Error>;
  rollbackFor?: Array<new (...args: unknown[]) => Error>;
}

export function Transactional(
  options: TransactionalOptions = {},
): <T>(
  target: object,
  propertyKey: string | symbol,
  descriptor: TypedPropertyDescriptor<T>,
) => TypedPropertyDescriptor<T> {
  return <T>(
    target: object,
    propertyKey: string | symbol,
    descriptor: TypedPropertyDescriptor<T>,
  ) => {
    Reflect.defineMetadata(
      TRANSACTIONAL_METADATA_KEY,
      options,
      descriptor.value as object,
    );
    return descriptor;
  };
}

export const InjectUnitOfWork = () => Inject(UNIT_OF_WORK);
