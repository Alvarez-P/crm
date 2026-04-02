import {
  EntityManager,
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  SaveOptions,
  RemoveOptions,
  DeepPartial,
  QueryDeepPartialEntity,
} from 'typeorm';

export interface ITransactionalRepository<T> {
  setManager(manager: EntityManager): void;
  save(entity: T, options?: SaveOptions): Promise<T>;
  saveMany(entities: T[], options?: SaveOptions): Promise<T[]>;
  findById(criteria: FindOptionsWhere<T>): Promise<T | null>;
  findOne(options: FindOneOptions<T>): Promise<T | null>;
  find(options?: FindManyOptions<T>): Promise<T[]>;
  findAll(): Promise<T[]>;
  update(
    criteria: FindOptionsWhere<T>,
    partialEntity: QueryDeepPartialEntity<T>,
  ): Promise<void>;
  remove(entity: T, options?: RemoveOptions): Promise<T>;
  removeMany(entities: T[], options?: RemoveOptions): Promise<T[]>;
  delete(criteria: FindOptionsWhere<T>): Promise<void>;
  count(options?: FindManyOptions<T>): Promise<number>;
  exists(options?: FindManyOptions<T>): Promise<boolean>;
  merge(intoEntity: T, ...entityLikes: DeepPartial<T>[]): T;
  preload(entityLike: DeepPartial<T>): Promise<T | null>;
}
