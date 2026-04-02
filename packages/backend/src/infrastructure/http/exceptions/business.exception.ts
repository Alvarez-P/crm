import { HttpException, HttpStatus } from '@nestjs/common';

interface BusinessExceptionOptions {
  code: string;
  message: string;
  status?: HttpStatus;
  details?: unknown;
}

export class BusinessException extends HttpException {
  constructor(options: BusinessExceptionOptions) {
    super(
      {
        statusCode: options.status || HttpStatus.BAD_REQUEST,
        code: options.code,
        message: options.message,
        details: options.details,
      },
      options.status || HttpStatus.BAD_REQUEST,
    );
  }
}

export class ResourceNotFoundException extends BusinessException {
  constructor(resource: string, identifier?: string) {
    super({
      code: 'RESOURCE_NOT_FOUND',
      message: identifier
        ? `${resource} with identifier '${identifier}' not found`
        : `${resource} not found`,
      status: HttpStatus.NOT_FOUND,
    });
  }
}

export class ValidationException extends BusinessException {
  constructor(message: string, details?: unknown) {
    super({
      code: 'VALIDATION_ERROR',
      message,
      status: HttpStatus.UNPROCESSABLE_ENTITY,
      details,
    });
  }
}

export class ConflictException extends BusinessException {
  constructor(resource: string, field: string, value: string) {
    super({
      code: 'RESOURCE_CONFLICT',
      message: `${resource} with ${field} '${value}' already exists`,
      status: HttpStatus.CONFLICT,
    });
  }
}
