import prisma from '../../config/database';
import * as tripRepo from './trip.repository';
import * as vehicleRepo from '../vehicles/vehicle.repository';
import * as driverRepo from '../drivers/driver.repository';
import { AppError } from '../../utils/response';
import { CreateTripDto, CompleteTripDto, tripQueryDto } from './trip.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof tripQueryDto>;

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  return tripRepo.findAll({ ...query, skip, take: query.limit });
};

export const getById = async (id: string) => {
  const trip = await tripRepo.findById(id);
  if (!trip) throw new AppError('Trip not found.', 404);
  return trip;
};

export const create = async (dto: CreateTripDto, userId: string) => {
  // Validate vehicle exists and is available
  const vehicle = await prisma.vehicle.findFirst({ where: { id: dto.vehicleId, deletedAt: null } });
  if (!vehicle) throw new AppError('Vehicle not found.', 404);
  if (vehicle.status !== 'AVAILABLE') throw new AppError(`Vehicle is not available. Current status: ${vehicle.status}.`, 400);
  if (vehicle.status === 'RETIRED') throw new AppError('Cannot assign a retired vehicle to a trip.', 400);

  // Validate cargo weight
  if (dto.cargoWeight > vehicle.maxCapacity) {
    throw new AppError(`Cargo weight (${dto.cargoWeight} kg) exceeds vehicle max capacity (${vehicle.maxCapacity} kg).`, 400);
  }

  // Validate driver exists and is available
  const driver = await prisma.driver.findFirst({ where: { id: dto.driverId, deletedAt: null } });
  if (!driver) throw new AppError('Driver not found.', 404);
  if (driver.status !== 'AVAILABLE') throw new AppError(`Driver is not available. Current status: ${driver.status}.`, 400);
  if (driver.status === 'SUSPENDED') throw new AppError('Cannot assign a suspended driver to a trip.', 400);

  // Validate driver license expiry
  if (driver.licenseExpiry < new Date()) {
    throw new AppError(`Driver's license has expired on ${driver.licenseExpiry.toDateString()}. Renew the license before assigning trips.`, 400);
  }

  // Check no double booking
  const vehicleActive = await tripRepo.hasActiveTrip(dto.vehicleId, undefined);
  if (vehicleActive) throw new AppError('This vehicle already has an active trip. Complete or cancel the existing trip first.', 400);

  const driverActive = await tripRepo.hasActiveTrip(undefined, dto.driverId);
  if (driverActive) throw new AppError('This driver already has an active trip. Complete or cancel the existing trip first.', 400);

  const tripNumber = await tripRepo.generateTripNumber();
  return tripRepo.create({
    ...dto,
    tripNumber,
    createdBy: userId,
    scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : undefined,
  });
};

export const dispatch = async (id: string) => {
  const trip = await getById(id);
  if (trip.status !== 'DRAFT') throw new AppError('Only DRAFT trips can be dispatched.', 400);

  // Re-validate before dispatching (state may have changed)
  const vehicle = await prisma.vehicle.findFirst({ where: { id: trip.vehicleId } });
  if (!vehicle || vehicle.status !== 'AVAILABLE') throw new AppError('Vehicle is no longer available for dispatch.', 400);

  const driver = await prisma.driver.findFirst({ where: { id: trip.driverId } });
  if (!driver || driver.status !== 'AVAILABLE') throw new AppError('Driver is no longer available for dispatch.', 400);
  if (driver.licenseExpiry < new Date()) throw new AppError("Driver's license has expired. Cannot dispatch.", 400);

  // Atomic status update
  await prisma.$transaction([
    prisma.vehicle.update({ where: { id: trip.vehicleId }, data: { status: 'ON_TRIP' } }),
    prisma.driver.update({ where: { id: trip.driverId }, data: { status: 'ON_TRIP' } }),
  ]);

  return tripRepo.updateStatus(id, 'DISPATCHED', { dispatchedAt: new Date() });
};

export const complete = async (id: string, dto: CompleteTripDto) => {
  const trip = await getById(id);
  if (!['DISPATCHED', 'IN_PROGRESS'].includes(trip.status)) {
    throw new AppError('Only DISPATCHED or IN_PROGRESS trips can be completed.', 400);
  }

  const profit = dto.actualRevenue && dto.fuelConsumed
    ? dto.actualRevenue - (dto.fuelConsumed * 100) // simplified calculation
    : undefined;

  // Atomic restore of vehicle and driver status
  await prisma.$transaction([
    prisma.vehicle.update({ where: { id: trip.vehicleId }, data: { status: 'AVAILABLE', currentOdometer: dto.actualDistance ? { increment: dto.actualDistance } : undefined } }),
    prisma.driver.update({ where: { id: trip.driverId }, data: { status: 'AVAILABLE' } }),
  ]);

  return tripRepo.updateStatus(id, 'COMPLETED', {
    completedAt: new Date(),
    actualDistance: dto.actualDistance,
    fuelConsumed: dto.fuelConsumed,
    actualRevenue: dto.actualRevenue,
    profit,
    notes: dto.notes,
  });
};

export const cancel = async (id: string) => {
  const trip = await getById(id);
  if (trip.status === 'COMPLETED') throw new AppError('Completed trips cannot be cancelled.', 400);
  if (trip.status === 'CANCELLED') throw new AppError('Trip is already cancelled.', 400);

  // Restore vehicle and driver if they were dispatched
  if (['DISPATCHED', 'IN_PROGRESS'].includes(trip.status)) {
    await prisma.$transaction([
      prisma.vehicle.update({ where: { id: trip.vehicleId }, data: { status: 'AVAILABLE' } }),
      prisma.driver.update({ where: { id: trip.driverId }, data: { status: 'AVAILABLE' } }),
    ]);
  }

  return tripRepo.updateStatus(id, 'CANCELLED', { cancelledAt: new Date() });
};
