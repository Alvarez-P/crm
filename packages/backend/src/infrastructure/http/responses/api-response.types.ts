export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message: string | null;
  timestamp: string;
  path: string;
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
  path: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type ApiResponseOf<T> = Promise<ApiSuccessResponse<T>>;

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedData<T> {
  items: T[];
  meta: PaginationMeta;
}

export type ApiPaginatedResponseOf<T> = Promise<
  ApiSuccessResponse<PaginatedData<T>>
>;
