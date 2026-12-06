import { z } from 'zod';
import { MESSAGE_METHOD_NOT_SUPPORTED } from '../services/constants';

export const brandSchema = z.object({
  id: z.number().int().positive(),
  brand: z.string().trim().min(1),
});

export const brandsResponseSchema = z.object({
  responseCode: z.literal(200),
  brands: z.array(brandSchema),
});

export const updateBrandsResponseSchema = z.object({
  responseCode: z.literal(405),
  message: z.literal(MESSAGE_METHOD_NOT_SUPPORTED),
});

export type Brand = z.infer<typeof brandSchema>;
export type BrandsResponse = z.infer<typeof brandsResponseSchema>;
