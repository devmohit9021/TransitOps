import prisma from '../../config/database';
import { Prisma, DriverStatus } from '@prisma/client';
import { CreateDriverDto, UpdateDriverDto } from './driver.dto';

export const findAll = async (filters: {
  status?: DriverStatus;
  search?: string;
  licenseExpiringSoon?: boolean;
  skip: number;
  take: number;
}) => {
  const soon = new Date();
  soon.setDate(soon.getDate() + 30);

  const where: Prisma.DriverWhereInput = {
    deletedAt: null,
    ...(filters.status && { status: filters.status }),
    ...(filters.licenseExpiringSoon && { licenseExpiry: { lte: soon } }),
    ...(filters.search && {
      OR: [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { licenseNo: { contains: filters.search, mode: 'insensitive' } },
        { phone: { contains: filters.search, mode: 'insensitive' } },
      ],
    }),
  };

  const [drivers, total] = await Promise.all([
    prisma.driver.findMany({ where, skip: filters.skip, take: filters.take, orderBy: { createdAt: 'desc' } }),
    prisma.driver.count({ where }),
  ]);

  return { drivers, total };
};

export const findById = (id: string) =>
  prisma.driver.findFirst({
    where: { id, deletedAt: null },
    include: {
      trips: { orderBy: { createdAt: 'desc' }, take: 5, include: { vehicle: true } },
      _count: { select: { trips: true } },
    },
  });

export const findAvailable = () =>
  prisma.driver.findMany({
    where: { status: 'AVAILABLE', deletedAt: null, licenseExpiry: { gt: new Date() } },
    orderBy: { name: 'asc' },
  });

export const findLicenseAlerts = () => {
  const thirtyDays = new Date();
  thirtyDays.setDate(thirtyDays.getDate() + 30);
  return prisma.driver.findMany({
    where: { deletedAt: null, licenseExpiry: { lte: thirtyDays } },
    orderBy: { licenseExpiry: 'asc' },
  });
};

export const create = (data: CreateDriverDto) =>
  prisma.driver.create({ data: { ...data, licenseExpiry: new Date(data.licenseExpiry) } });

export const update = (id: string, data: UpdateDriverDto) =>
  prisma.driver.update({ where: { id }, data: { ...data, licenseExpiry: data.licenseExpiry ? new Date(data.licenseExpiry) : undefined } });

export const updateStatus = (id: string, status: DriverStatus) =>
  prisma.driver.update({ where: { id }, data: { status } });

export const softDelete = (id: string) =>
  prisma.driver.update({ where: { id }, data: { deletedAt: new Date() } });
