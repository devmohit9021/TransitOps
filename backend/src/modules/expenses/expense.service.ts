import prisma from '../../config/database';
import { CreateExpenseDto, expenseQueryDto } from './expense.dto';
import { z } from 'zod';

type QueryParams = z.infer<typeof expenseQueryDto>;
const include = {
  vehicle: { select: { id: true, name: true, registrationNo: true } },
  trip: { select: { id: true, tripNumber: true } },
  recordedByUser: { select: { id: true, name: true } },
};

export const getAll = async (query: QueryParams) => {
  const skip = (query.page - 1) * query.limit;
  const where = {
    ...(query.category && { category: query.category }),
    ...(query.vehicleId && { vehicleId: query.vehicleId }),
  };
  const [expenses, total] = await Promise.all([
    prisma.expense.findMany({ where, skip, take: query.limit, orderBy: { date: 'desc' }, include }),
    prisma.expense.count({ where }),
  ]);
  return { expenses, total };
};

export const getById = (id: string) => prisma.expense.findUnique({ where: { id }, include });

export const create = (dto: CreateExpenseDto, userId: string) =>
  prisma.expense.create({
    data: { ...dto, recordedBy: userId, date: dto.date ? new Date(dto.date) : new Date() },
    include,
  });

export const getBreakdown = async () => {
  const breakdown = await prisma.expense.groupBy({
    by: ['category'],
    _sum: { amount: true },
    _count: true,
  });
  return breakdown;
};

export const getTotalOperationalCost = async (vehicleId?: string) => {
  const where = vehicleId ? { vehicleId } : {};
  const agg = await prisma.expense.aggregate({ where, _sum: { amount: true }, _count: true });
  return agg;
};
