import prisma from '../../config/database';
import { AppError } from '../../utils/response';
import { CreateMaintenanceDto, CompleteMaintenanceDto, maintenanceQueryDto } from './maintenance.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof maintenanceQueryDto>;

const include = { vehicle: { select: { id: true, name: true, registrationNo: true, vehicleNo: true } } };

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  const where = {
    ...(query.status && { status: query.status }),
    ...(query.vehicleId && { vehicleId: query.vehicleId }),
  };
  const [records, total] = await Promise.all([
    prisma.maintenance.findMany({ where, skip, take: query.limit, orderBy: { createdAt: 'desc' }, include }),
    prisma.maintenance.count({ where }),
  ]);
  return { records, total };
};

export const getById = async (id: string) => {
  const record = await prisma.maintenance.findUnique({ where: { id }, include });
  if (!record) throw new AppError('Maintenance record not found.', 404);
  return record;
};

export const create = async (dto: CreateMaintenanceDto) => {
  const vehicle = await prisma.vehicle.findFirst({ where: { id: dto.vehicleId, deletedAt: null } });
  if (!vehicle) throw new AppError('Vehicle not found.', 404);
  if (vehicle.status === 'ON_TRIP') throw new AppError('Cannot schedule maintenance for a vehicle currently on a trip.', 400);
  if (vehicle.status === 'RETIRED') throw new AppError('Cannot schedule maintenance for a retired vehicle.', 400);

  // Automatically set vehicle to IN_SHOP
  await prisma.vehicle.update({ where: { id: dto.vehicleId }, data: { status: 'IN_SHOP' } });

  return prisma.maintenance.create({
    data: { ...dto, startDate: new Date(dto.startDate), endDate: dto.endDate ? new Date(dto.endDate) : undefined, status: 'IN_PROGRESS' },
    include,
  });
};

export const complete = async (id: string, dto: CompleteMaintenanceDto) => {
  const record = await getById(id);
  if (record.status === 'COMPLETED') throw new AppError('Maintenance is already completed.', 400);

  // Restore vehicle to AVAILABLE
  await prisma.vehicle.update({ where: { id: record.vehicleId }, data: { status: 'AVAILABLE' } });

  return prisma.maintenance.update({
    where: { id },
    data: { status: 'COMPLETED', cost: dto.cost, endDate: dto.endDate ? new Date(dto.endDate) : new Date(), notes: dto.notes },
    include,
  });
};

export const cancel = async (id: string) => {
  const record = await getById(id);
  if (record.status === 'COMPLETED') throw new AppError('Completed maintenance cannot be cancelled.', 400);

  // Restore vehicle to AVAILABLE
  await prisma.vehicle.update({ where: { id: record.vehicleId }, data: { status: 'AVAILABLE' } });
  return prisma.maintenance.update({ where: { id }, data: { status: 'CANCELLED' }, include });
};
