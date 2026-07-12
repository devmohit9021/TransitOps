import { z } from 'zod';

export const createTripDto = z.object({
  source: z.string().min(1, 'Source is required'),
  destination: z.string().min(1, 'Destination is required'),
  vehicleId: z.string().uuid('Invalid vehicle ID'),
  driverId: z.string().uuid('Invalid driver ID'),
  cargoType: z.string().optional(),
  cargoWeight: z.number().positive('Cargo weight must be positive'),
  plannedDistance: z.number().positive('Planned distance must be positive'),
  estimatedRevenue: z.number().optional(),
  scheduledAt: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const completeTripDto = z.object({
  actualDistance: z.number().positive().optional(),
  fuelConsumed: z.number().positive().optional(),
  actualRevenue: z.number().optional(),
  notes: z.string().optional(),
});

export const tripQueryDto = z.object({
  status: z.enum(['DRAFT', 'DISPATCHED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  vehicleId: z.string().optional(),
  driverId: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateTripDto = z.infer<typeof createTripDto>;
export type CompleteTripDto = z.infer<typeof completeTripDto>;
