import { z } from 'zod';

export const createDriverDto = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email().optional(),
  phone: z.string().min(10, 'Valid phone number required'),
  licenseNo: z.string().min(1, 'License number is required'),
  licenseCategory: z.string().min(1, 'License category is required'),
  licenseExpiry: z.string().datetime('Invalid date'),
  safetyScore: z.number().min(0).max(100).default(100),
  experience: z.number().min(0).default(0),
  address: z.string().optional(),
  emergencyContact: z.string().optional(),
  emergencyPhone: z.string().optional(),
  notes: z.string().optional(),
});

export const updateDriverDto = createDriverDto.partial();

export const driverQueryDto = z.object({
  status: z.enum(['AVAILABLE', 'ON_TRIP', 'OFF_DUTY', 'SUSPENDED']).optional(),
  search: z.string().optional(),
  licenseExpiringSoon: z.coerce.boolean().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateDriverDto = z.infer<typeof createDriverDto>;
export type UpdateDriverDto = z.infer<typeof updateDriverDto>;
