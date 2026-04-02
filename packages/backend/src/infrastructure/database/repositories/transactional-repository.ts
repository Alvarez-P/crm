import {
  EntityManager,
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
  Repository,
  SaveOptions,
  RemoveOptions,
  DeepPartial,
  QueryDeepPartialEntity,
} from 'typeorm';
import { ITransactionalRepository } from '../interfaces/transactional-repository.interface';

export abstract class TransactionalRepository<
  T extends object,
> implements ITransactionalRepository<T> {
  protected manager: EntityManager | null = null;
  protected abstract readonly repository: Repository<T>;

  setManager(manager: EntityManager | null): void {
    this.manager = manager;
  }

  protected getRepo(): Repository<T> {
    return (
      this.manager?.getRepository<T>(this.repository.target as string) ??
      this.repository
    );
  }

  async save(entity: T, options?: SaveOptions): Promise<T> {
    return this.getRepo().save(entity, options);
  }

  async saveMany(entities: T[], options?: SaveOptions): Promise<T[]> {
    return this.getRepo().save(entities, options);
  }

  async findById(condition: FindOptionsWhere<T>): Promise<T | null> {
    return this.getRepo().findOneBy(condition);
  }

  async findOne(options: FindOneOptions<T>): Promise<T | null> {
    return this.getRepo().findOne(options);
  }

  async find(options?: FindManyOptions<T>): Promise<T[]> {
    return this.getRepo().find(options);
  }

  async findAll(): Promise<T[]> {
    return this.getRepo().find();
  }

  async update(
    criteria: FindOptionsWhere<T>,
    partialEntity: QueryDeepPartialEntity<T>,
  ): Promise<void> {
    await this.getRepo().update(criteria, partialEntity);
  }

  async remove(entity: T, options?: RemoveOptions): Promise<T> {
    return this.getRepo().remove(entity, options);
  }

  async removeMany(entities: T[], options?: RemoveOptions): Promise<T[]> {
    return this.getRepo().remove(entities, options);
  }

  async delete(criteria: FindOptionsWhere<T>): Promise<void> {
    await this.getRepo().delete(criteria);
  }

  async count(options?: FindManyOptions<T>): Promise<number> {
    return this.getRepo().count(options);
  }

  async exists(options?: FindManyOptions<T>): Promise<boolean> {
    const count = await this.count(options);
    return count > 0;
  }

  merge(intoEntity: T, ...entityLikes: DeepPartial<T>[]): T {
    return this.getRepo().merge(intoEntity, ...entityLikes);
  }

  async preload(entityLike: DeepPartial<T>): Promise<T | null> {
    const result = await this.getRepo().preload(entityLike);
    return result ?? null;
  }
}
