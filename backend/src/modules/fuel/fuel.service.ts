import prisma from '../../config/database';
import { CreateFuelLogDto, fuelQueryDto } from './fuel.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof fuelQueryDto>;
const include = {
  vehicle: { select: { id: true, name: true, registrationNo: true } },
  driver: { select: { id: true, name: true } },
  trip: { select: { id: true, tripNumber: true } },
};

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  const where = {
    ...(query.vehicleId && { vehicleId: query.vehicleId }),
    ...(query.tripId && { tripId: query.tripId }),
  };
  const [fuelLogs, total] = await Promise.all([
    prisma.fuelLog.findMany({ where, skip, take: query.limit, orderBy: { date: 'desc' }, include }),
    prisma.fuelLog.count({ where }),
  ]);
  return { fuelLogs, total };
};

export const getById = (id: string) => prisma.fuelLog.findUnique({ where: { id }, include });

export const create = async (dto: CreateFuelLogDto, userId: string) => {
  const totalCost = dto.liters * dto.pricePerLiter;
  return prisma.fuelLog.create({
    data: { ...dto, totalCost, recordedBy: userId, date: dto.date ? new Date(dto.date) : new Date() },
    include,
  });
};

export const getStats = async (vehicleId?: string) => {
  const where = vehicleId ? { vehicleId } : {};
  const agg = await prisma.fuelLog.aggregate({
    where,
    _sum: { liters: true, totalCost: true },
    _avg: { pricePerLiter: true },
    _count: true,
  });
  return agg;
};
