import { z } from 'zod';

export const createVehicleDto = z.object({
  registrationNo: z.string().min(1, 'Registration number is required'),
  vehicleNo: z.string().min(1, 'Vehicle number is required'),
  name: z.string().min(1, 'Vehicle name is required'),
  model: z.string().min(1, 'Model is required'),
  manufacturer: z.string().optional(),
  type: z.enum(['TRUCK', 'VAN', 'MINI_TRUCK', 'HEAVY_VEHICLE', 'TANKER', 'CONTAINER', 'PICKUP', 'BUS', 'OTHER']),
  fuelType: z.enum(['DIESEL', 'PETROL', 'CNG', 'ELECTRIC', 'HYBRID']).default('DIESEL'),
  maxCapacity: z.number().positive('Max capacity must be positive'),
  currentOdometer: z.number().min(0).default(0),
  acquisitionCost: z.number().positive('Acquisition cost must be positive'),
  purchaseDate: z.string().datetime().optional(),
  insuranceExpiry: z.string().datetime().optional(),
  fitnessExpiry: z.string().datetime().optional(),
  pollutionExpiry: z.string().datetime().optional(),
  notes: z.string().optional(),
});

export const updateVehicleDto = createVehicleDto.partial();

export const vehicleQueryDto = z.object({
  status: z.enum(['AVAILABLE', 'ON_TRIP', 'IN_SHOP', 'RETIRED']).optional(),
  type: z.enum(['TRUCK', 'VAN', 'MINI_TRUCK', 'HEAVY_VEHICLE', 'TANKER', 'CONTAINER', 'PICKUP', 'BUS', 'OTHER']).optional(),
  search: z.string().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(20),
});

export type CreateVehicleDto = z.infer<typeof createVehicleDto>;
export type UpdateVehicleDto = z.infer<typeof updateVehicleDto>;
