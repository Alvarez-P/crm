import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { User } from '../../../../domain/entities/user.entity';
import { TransactionalRepository } from '../transactional-repository';
import { PaginatedData } from '../../../http/responses/api-response.types';

export { User };

@Injectable()
export class UserRepository extends TransactionalRepository<User> {
  protected readonly repository: Repository<User>;

  constructor(
    @InjectRepository(User)
    repository: Repository<User>,
  ) {
    super();
    this.repository = repository;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOne({
      where: { email } as FindOptionsWhere<User>,
    });
  }

  async findActive(): Promise<User[]> {
    return this.find({
      where: { isActive: true } as FindOptionsWhere<User>,
      order: { createdAt: 'DESC' },
    });
  }

  async findByName(name: string): Promise<User[]> {
    return this.getRepo()
      .createQueryBuilder('user')
      .where('user.firstName ILIKE :name', { name: `%${name}%` })
      .orWhere('user.lastName ILIKE :name', { name: `%${name}%` })
      .getMany();
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.count({
      where: { email } as FindOptionsWhere<User>,
    });
    return count > 0;
  }

  async bulkUpdateStatus(ids: string[], isActive: boolean): Promise<void> {
    await this.getRepo().update(
      { id: { $in: ids } } as unknown as FindOptionsWhere<User>,
      { isActive } as Partial<User>,
    );
  }

  async deleteInactive(): Promise<number> {
    const result = await this.getRepo().delete({
      isActive: false,
    } as FindOptionsWhere<User>);
    return result.affected ?? 0;
  }

  async findPaginated(
    page: number,
    limit: number,
  ): Promise<PaginatedData<User>> {
    const [items, total] = await this.getRepo().findAndCount({
      where: { isActive: true } as FindOptionsWhere<User>,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const totalPages = Math.ceil(total / limit);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    };
  }
}
