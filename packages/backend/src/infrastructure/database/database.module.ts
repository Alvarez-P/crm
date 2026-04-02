import { Module, Scope } from '@nestjs/common';
import { TypeOrmModule, getDataSourceToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { IUnitOfWork, UNIT_OF_WORK } from './interfaces/unit-of-work.interface';
import { TypeOrmUnitOfWork } from './unit-of-work/typeorm-unit-of-work';
import { TransactionalInterceptor } from './interceptors/transactional.interceptor';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'app_database',
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV !== 'production',
    }),
  ],
  providers: [
    {
      provide: UNIT_OF_WORK,
      scope: Scope.TRANSIENT,
      useFactory: (dataSource: DataSource) => {
        return new TypeOrmUnitOfWork(dataSource);
      },
      inject: [getDataSourceToken()],
    },
    {
      provide: TransactionalInterceptor,
      scope: Scope.TRANSIENT,
      useFactory: (unitOfWork: IUnitOfWork) => {
        return new TransactionalInterceptor(unitOfWork);
      },
      inject: [UNIT_OF_WORK],
    },
  ],
  exports: [
    TypeOrmModule,
    UNIT_OF_WORK,
    TransactionalInterceptor,
  ],
})
export class DatabaseModule {}
