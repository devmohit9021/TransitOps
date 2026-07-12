import prisma from '../../config/database';
import { Prisma, VehicleStatus, VehicleType } from '@prisma/client';
import { CreateVehicleDto, UpdateVehicleDto } from './vehicle.dto';

export const findAll = async (filters: {
  status?: VehicleStatus;
  type?: VehicleType;
  search?: string;
  skip: number;
  take: number;
}) => {
  const where: Prisma.VehicleWhereInput = {
    deletedAt: null,
    ...(filters.status && { status: filters.status }),
    ...(filters.type && { type: filters.type }),
    ...(filters.search && {
      OR: [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { registrationNo: { contains: filters.search, mode: 'insensitive' } },
        { vehicleNo: { contains: filters.search, mode: 'insensitive' } },
        { model: { contains: filters.search, mode: 'insensitive' } },
      ],
    }),
  };

  const [vehicles, total] = await Promise.all([
    prisma.vehicle.findMany({ where, skip: filters.skip, take: filters.take, orderBy: { createdAt: 'desc' } }),
    prisma.vehicle.count({ where }),
  ]);

  return { vehicles, total };
};

export const findById = (id: string) =>
  prisma.vehicle.findFirst({
    where: { id, deletedAt: null },
    include: {
      trips: { orderBy: { createdAt: 'desc' }, take: 5 },
      maintenance: { orderBy: { createdAt: 'desc' }, take: 5 },
      _count: { select: { trips: true, fuelLogs: true, expenses: true } },
    },
  });

export const findAvailable = () =>
  prisma.vehicle.findMany({
    where: { status: 'AVAILABLE', deletedAt: null },
    orderBy: { name: 'asc' },
  });

export const create = (data: CreateVehicleDto) =>
  prisma.vehicle.create({ data: { ...data, purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : undefined, insuranceExpiry: data.insuranceExpiry ? new Date(data.insuranceExpiry) : undefined, fitnessExpiry: data.fitnessExpiry ? new Date(data.fitnessExpiry) : undefined, pollutionExpiry: data.pollutionExpiry ? new Date(data.pollutionExpiry) : undefined } });

export const update = (id: string, data: UpdateVehicleDto) =>
  prisma.vehicle.update({ where: { id }, data: { ...data, purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : undefined, insuranceExpiry: data.insuranceExpiry ? new Date(data.insuranceExpiry) : undefined, fitnessExpiry: data.fitnessExpiry ? new Date(data.fitnessExpiry) : undefined, pollutionExpiry: data.pollutionExpiry ? new Date(data.pollutionExpiry) : undefined } });

export const updateStatus = (id: string, status: VehicleStatus) =>
  prisma.vehicle.update({ where: { id }, data: { status } });

export const softDelete = (id: string) =>
  prisma.vehicle.update({ where: { id }, data: { deletedAt: new Date() } });
