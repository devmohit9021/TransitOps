import { z } from 'zod';

export const createMaintenanceDto = z.object({
  vehicleId: z.string().uuid(),
  type: z.string().min(1, 'Maintenance type is required'),
  description: z.string().optional(),
  workshop: z.string().optional(),
  mechanic: z.string().optional(),
  cost: z.number().positive().optional(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const completeMaintenanceDto = z.object({
  cost: z.number().positive().optional(),
  endDate: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const maintenanceQueryDto = z.object({
  status: z.enum(['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  vehicleId: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateMaintenanceDto = z.infer<typeof createMaintenanceDto>;
export type CompleteMaintenanceDto = z.infer<typeof completeMaintenanceDto>;
