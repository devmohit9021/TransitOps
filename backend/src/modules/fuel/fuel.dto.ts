import { z } from 'zod';

export const createFuelLogDto = z.object({
  vehicleId: z.string().uuid(),
  tripId: z.string().uuid().optional(),
  driverId: z.string().uuid().optional(),
  liters: z.number().positive('Liters must be positive'),
  pricePerLiter: z.number().positive('Price per liter must be positive'),
  station: z.string().optional(),
  odometer: z.number().optional(),
  date: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const fuelQueryDto = z.object({
  vehicleId: z.string().optional(),
  tripId: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateFuelLogDto = z.infer<typeof createFuelLogDto>;
