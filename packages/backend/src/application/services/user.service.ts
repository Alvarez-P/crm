import {
  Injectable,
  Inject,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../infrastructure/database/repositories/implementations/user.repository';
import { UNIT_OF_WORK, Transactional } from '../../infrastructure/database';
import type { IUnitOfWork } from '../../infrastructure/database';
import { UserBuilder } from '../../domain/builders/user.builder';
import { PaginatedData } from '../../infrastructure/http/responses/api-response.types';

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  email?: string;
}

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    @Inject(UNIT_OF_WORK) private readonly unitOfWork: IUnitOfWork,
  ) {}

  @Transactional()
  async create(dto: CreateUserDto): Promise<User> {
    const exists = await this.userRepository.existsByEmail(dto.email);
    if (exists) {
      throw new ConflictException(
        `Ya existe un usuario con el email ${dto.email}`,
      );
    }

    const user = new UserBuilder()
      .withFirstName(dto.firstName)
      .withLastName(dto.lastName)
      .withEmail(dto.email)
      .build();

    return this.userRepository.save(user);
  }

  @Transactional()
  async createMultipleUsers(dtos: CreateUserDto[]): Promise<User[]> {
    const users: User[] = [];

    for (const dto of dtos) {
      const user = new UserBuilder()
        .withFirstName(dto.firstName)
        .withLastName(dto.lastName)
        .withEmail(dto.email)
        .build();
      users.push(user);
    }

    return this.userRepository.saveMany(users);
  }

  @Transactional()
  async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findById({ id });
    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    if (dto.email && dto.email !== user.email) {
      const exists = await this.userRepository.existsByEmail(dto.email);
      if (exists) {
        throw new ConflictException(
          `Ya existe un usuario con el email ${dto.email}`,
        );
      }
    }

    user.update(dto);
    return this.userRepository.save(user);
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findById({ id });
    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return user;
  }

  async findActive(): Promise<User[]> {
    return this.userRepository.findActive();
  }

  async searchByName(name: string): Promise<User[]> {
    return this.userRepository.findByName(name);
  }

  findPaginated(page: number, limit: number): Promise<PaginatedData<User>> {
    return this.userRepository.findPaginated(page, limit);
  }

  @Transactional()
  async deactivateUser(id: string): Promise<User> {
    const user = await this.userRepository.findById({ id });
    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    user.deactivate();
    return this.userRepository.save(user);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.userRepository.findById({ id });
    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }

    await this.unitOfWork.execute(async () => {
      await this.userRepository.remove(user);
    });
  }

  @Transactional({ propagation: 'REQUIRED' })
  async transferData(fromUserId: string, toUserId: string): Promise<void> {
    const fromUser = await this.userRepository.findById({ id: fromUserId });
    const toUser = await this.userRepository.findById({ id: toUserId });

    if (!fromUser || !toUser) {
      throw new NotFoundException('Uno o ambos usuarios no encontrados');
    }

    fromUser.deactivate();
    toUser.activate();

    await this.userRepository.save(fromUser);
    await this.userRepository.save(toUser);
  }
}
