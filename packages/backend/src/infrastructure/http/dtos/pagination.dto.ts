import { z } from 'zod';

export const paginationSchema = z.object({
  page: z
    .string()
    .default('1')
    .transform((val) => parseInt(val, 10))
    .refine((val) => val >= 1, { message: 'page must be at least 1' }),
  limit: z
    .string()
    .default('10')
    .transform((val) => parseInt(val, 10))
    .refine((val) => val >= 1, { message: 'limit must be at least 1' })
    .refine((val) => val <= 100, { message: 'limit cannot exceed 100' }),
});

export type PaginationDto = z.infer<typeof paginationSchema>;
