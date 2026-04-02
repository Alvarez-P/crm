import { QueryRunner, EntityManager } from 'typeorm';

export const UNIT_OF_WORK = Symbol('UNIT_OF_WORK');

export interface IUnitOfWork {
  startTransaction(): Promise<void>;
  commitTransaction(): Promise<void>;
  rollbackTransaction(): Promise<void>;
  release(): Promise<void>;
  execute<T>(operation: (manager: EntityManager) => Promise<T>): Promise<T>;
  getManager(): EntityManager;
  getQueryRunner(): QueryRunner | null;
  hasActiveTransaction(): boolean;
}
