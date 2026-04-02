import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiSuccessResponse } from '../responses/api-response.types';
import { Request } from 'express';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiSuccessResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiSuccessResponse<T>> {
    const request: Request = context.switchToHttp().getRequest();
    const path: string = request.url;

    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        message: null,
        timestamp: new Date().toISOString(),
        path,
      })),
    );
  }
}
