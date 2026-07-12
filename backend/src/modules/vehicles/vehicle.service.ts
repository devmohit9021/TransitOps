import * as vehicleRepo from './vehicle.repository';
import { AppError } from '../../utils/response';
import { CreateVehicleDto, UpdateVehicleDto, vehicleQueryDto } from './vehicle.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof vehicleQueryDto>;

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  return vehicleRepo.findAll({ ...query, skip, take: query.limit });
};

export const getById = async (id: string) => {
  const vehicle = await vehicleRepo.findById(id);
  if (!vehicle) throw new AppError('Vehicle not found.', 404);
  return vehicle;
};

export const getAvailable = () => vehicleRepo.findAvailable();

export const create = async (dto: CreateVehicleDto) => {
  return vehicleRepo.create(dto);
};

export const update = async (id: string, dto: UpdateVehicleDto) => {
  await getById(id);
  return vehicleRepo.update(id, dto);
};

export const retire = async (id: string) => {
  const vehicle = await getById(id);
  if (vehicle.status === 'ON_TRIP') {
    throw new AppError('Cannot retire a vehicle that is currently on a trip.', 400);
  }
  if (vehicle.status === 'IN_SHOP') {
    throw new AppError('Cannot retire a vehicle that is currently in maintenance. Complete maintenance first.', 400);
  }
  return vehicleRepo.updateStatus(id, 'RETIRED');
};

export const remove = async (id: string) => {
  const vehicle = await getById(id);
  if (vehicle.status === 'ON_TRIP') {
    throw new AppError('Cannot delete a vehicle that is currently on a trip.', 400);
  }
  return vehicleRepo.softDelete(id);
};
