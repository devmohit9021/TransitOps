import * as driverRepo from './driver.repository';
import { AppError } from '../../utils/response';
import { CreateDriverDto, UpdateDriverDto, driverQueryDto } from './driver.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof driverQueryDto>;

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  return driverRepo.findAll({ ...query, skip, take: query.limit });
};

export const getById = async (id: string) => {
  const driver = await driverRepo.findById(id);
  if (!driver) throw new AppError('Driver not found.', 404);
  return driver;
};

export const getAvailable = () => driverRepo.findAvailable();

export const getLicenseAlerts = () => driverRepo.findLicenseAlerts();

export const create = (dto: CreateDriverDto) => driverRepo.create(dto);

export const update = async (id: string, dto: UpdateDriverDto) => {
  await getById(id);
  return driverRepo.update(id, dto);
};

export const suspend = async (id: string) => {
  const driver = await getById(id);
  if (driver.status === 'ON_TRIP') throw new AppError('Cannot suspend a driver who is currently on a trip.', 400);
  if (driver.status === 'SUSPENDED') throw new AppError('Driver is already suspended.', 400);
  return driverRepo.updateStatus(id, 'SUSPENDED');
};

export const activate = async (id: string) => {
  const driver = await getById(id);
  if (driver.status !== 'SUSPENDED') throw new AppError('Driver is not suspended.', 400);
  return driverRepo.updateStatus(id, 'AVAILABLE');
};

export const remove = async (id: string) => {
  const driver = await getById(id);
  if (driver.status === 'ON_TRIP') throw new AppError('Cannot delete a driver who is currently on a trip.', 400);
  return driverRepo.softDelete(id);
};
