import {
  PipeTransform,
  Injectable,
  BadRequestException,
  HttpException,
} from '@nestjs/common';
import { ZodError, ZodType } from 'zod';

@Injectable()
export class CreateZodDtoPipe<T> implements PipeTransform {
  constructor(
    private dtoClass: ZodType<T>,
    private readonly throwable: (
      objectOrError: any,
      descriptionOrOptions?:
        | string
        | {
            cause: unknown;
            description?: string;
          },
    ) => HttpException = (errors) => new BadRequestException(errors),
  ) {}

  transform(value: unknown): T {
    const parsed = this.dtoClass.safeParse(value);

    if (!parsed.success) {
      const errorMessages = this.formatErrors(parsed.error);
      throw this.throwable({
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: errorMessages,
      });
    }

    return parsed.data;
  }

  private formatErrors(error: ZodError): string[] {
    return error.issues.map((issue) => {
      const path = issue.path.length > 0 ? issue.path.join('.') : 'value';
      return `${path}: ${issue.message}`;
    });
  }
}
