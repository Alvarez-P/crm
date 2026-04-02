import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UsePipes,
} from '@nestjs/common';
import { UserService } from '../../../application/services/user.service';
import { User } from '../../../domain/entities/user.entity';
import { paginationSchema, PaginationDto } from '../dtos/pagination.dto';
import {
  ApiPaginatedResponseOf,
  PaginatedData,
} from '../responses/api-response.types';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
}

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserRequest): Promise<User> {
    return this.userService.create(dto);
  }

  @Get()
  @UsePipes(new ZodValidationPipe(paginationSchema))
  async findAll(
    @Query() pagination: PaginationDto,
  ): ApiPaginatedResponseOf<User> {
    const result: PaginatedData<User> = await this.userService.findPaginated(
      pagination.page,
      pagination.limit,
    );

    return {
      success: true,
      data: result,
      message: null,
      timestamp: new Date().toISOString(),
      path: '/users',
    };
  }

  @Get('search')
  async search(@Query('name') name: string): Promise<User[]> {
    return this.userService.searchByName(name);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<User> {
    return this.userService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserRequest,
  ): Promise<User> {
    return this.userService.updateUser(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.userService.deleteUser(id);
  }

  @Post(':id/deactivate')
  @HttpCode(HttpStatus.OK)
  async deactivate(@Param('id') id: string): Promise<User> {
    return this.userService.deactivateUser(id);
  }

  @Post('batch')
  @HttpCode(HttpStatus.CREATED)
  async createBatch(@Body() dtos: CreateUserRequest[]): Promise<User[]> {
    return this.userService.createMultipleUsers(dtos);
  }
}
