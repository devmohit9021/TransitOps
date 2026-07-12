import { z } from 'zod';

export const createExpenseDto = z.object({
  vehicleId: z.string().uuid().optional(),
  tripId: z.string().uuid().optional(),
  category: z.enum(['FUEL', 'MAINTENANCE', 'INSURANCE', 'REPAIR', 'PARKING', 'TOLL', 'SALARY', 'OTHER']),
  amount: z.number().positive('Amount must be positive'),
  description: z.string().optional(),
  date: z.string().datetime().optional(),
});

export const expenseQueryDto = z.object({
  category: z.enum(['FUEL', 'MAINTENANCE', 'INSURANCE', 'REPAIR', 'PARKING', 'TOLL', 'SALARY', 'OTHER']).optional(),
  vehicleId: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateExpenseDto = z.infer<typeof createExpenseDto>;
