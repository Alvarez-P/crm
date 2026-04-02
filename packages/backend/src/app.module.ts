import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from './infrastructure/database/database.module';
import { User } from './domain/entities/user.entity';
import { UserRepository } from './infrastructure/database/repositories/implementations/user.repository';
import { UserService } from './application/services/user.service';
import { UserController } from './infrastructure/http/controllers/user.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UserController],
  providers: [UserRepository, UserService],
})
export class AppModule {}
