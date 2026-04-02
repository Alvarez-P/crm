import { Injectable, Scope } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, EntityManager, QueryRunner } from 'typeorm';
import { IUnitOfWork } from '../interfaces/unit-of-work.interface';

@Injectable({ scope: Scope.TRANSIENT })
export class TypeOrmUnitOfWork implements IUnitOfWork {
  private queryRunner: QueryRunner | null = null;

  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async startTransaction(): Promise<void> {
    if (this.queryRunner?.isTransactionActive) {
      throw new Error('Ya existe una transacción activa');
    }

    this.queryRunner = this.dataSource.createQueryRunner();
    await this.queryRunner.connect();
    await this.queryRunner.startTransaction();
  }

  async commitTransaction(): Promise<void> {
    if (!this.queryRunner?.isTransactionActive) {
      throw new Error('No hay una transacción activa para confirmar');
    }

    try {
      await this.queryRunner.commitTransaction();
    } finally {
      await this.release();
    }
  }

  async rollbackTransaction(): Promise<void> {
    if (!this.queryRunner?.isTransactionActive) {
      throw new Error('No hay una transacción activa para revertir');
    }

    try {
      await this.queryRunner.rollbackTransaction();
    } finally {
      await this.release();
    }
  }

  async release(): Promise<void> {
    if (this.queryRunner) {
      await this.queryRunner.release();
      this.queryRunner = null;
    }
  }

  async execute<T>(
    operation: (manager: EntityManager) => Promise<T>,
  ): Promise<T> {
    await this.startTransaction();

    try {
      const result = await operation(this.getManager());
      await this.commitTransaction();
      return result;
    } catch (error) {
      await this.rollbackTransaction();
      throw error;
    }
  }

  getManager(): EntityManager {
    return this.queryRunner?.manager ?? this.dataSource.manager;
  }

  getQueryRunner(): QueryRunner | null {
    return this.queryRunner;
  }

  hasActiveTransaction(): boolean {
    return this.queryRunner?.isTransactionActive ?? false;
  }
}
