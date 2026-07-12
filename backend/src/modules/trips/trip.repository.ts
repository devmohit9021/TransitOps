import prisma from '../../config/database';
import { Prisma, TripStatus } from '@prisma/client';
import { CreateTripDto } from './trip.dto';

const tripInclude = {
  vehicle: { select: { id: true, name: true, registrationNo: true, vehicleNo: true, type: true } },
  driver: { select: { id: true, name: true, phone: true, licenseNo: true } },
  creator: { select: { id: true, name: true, email: true } },
};

export const findAll = async (filters: {
  status?: TripStatus;
  vehicleId?: string;
  driverId?: string;
  search?: string;
  skip: number;
  take: number;
}) => {
  const where: Prisma.TripWhereInput = {
    ...(filters.status && { status: filters.status }),
    ...(filters.vehicleId && { vehicleId: filters.vehicleId }),
    ...(filters.driverId && { driverId: filters.driverId }),
    ...(filters.search && {
      OR: [
        { tripNumber: { contains: filters.search, mode: 'insensitive' } },
        { source: { contains: filters.search, mode: 'insensitive' } },
        { destination: { contains: filters.search, mode: 'insensitive' } },
      ],
    }),
  };

  const [trips, total] = await Promise.all([
    prisma.trip.findMany({ where, skip: filters.skip, take: filters.take, orderBy: { createdAt: 'desc' }, include: tripInclude }),
    prisma.trip.count({ where }),
  ]);

  return { trips, total };
};

export const findById = (id: string) =>
  prisma.trip.findUnique({ where: { id }, include: tripInclude });

export const generateTripNumber = async (): Promise<string> => {
  const count = await prisma.trip.count();
  return `TRP-${String(count + 1).padStart(5, '0')}`;
};

export const create = (data: CreateTripDto & { tripNumber: string; createdBy: string; scheduledAt?: Date }) =>
  prisma.trip.create({ data: { ...data, scheduledAt: data.scheduledAt }, include: tripInclude });

export const updateStatus = (id: string, status: TripStatus, extra?: Partial<{ dispatchedAt: Date; completedAt: Date; cancelledAt: Date; actualDistance: number; fuelConsumed: number; actualRevenue: number; profit: number; notes: string }>) =>
  prisma.trip.update({ where: { id }, data: { status, ...extra }, include: tripInclude });

export const hasActiveTrip = async (vehicleId?: string, driverId?: string): Promise<boolean> => {
  const count = await prisma.trip.count({
    where: {
      status: { in: ['DISPATCHED', 'IN_PROGRESS'] },
      OR: [
        ...(vehicleId ? [{ vehicleId }] : []),
        ...(driverId ? [{ driverId }] : []),
      ],
    },
  });
  return count > 0;
};
