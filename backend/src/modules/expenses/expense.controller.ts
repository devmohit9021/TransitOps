import { Request, Response } from 'express';
import * as expenseService from './expense.service';
import { createExpenseDto, expenseQueryDto } from './expense.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = expenseQueryDto.parse(req.query);
  const { expenses, total } = await expenseService.getAll(query);
  sendSuccess(res, 'Expenses retrieved.', expenses, 200, { total, page: query.page, limit: query.limit });
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const expense = await expenseService.getById(req.params.id);
  sendSuccess(res, 'Expense retrieved.', expense);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createExpenseDto.parse(req.body);
  const expense = await expenseService.create(dto, req.user!.id);
  sendSuccess(res, 'Expense recorded successfully.', expense, 201);
});

export const getBreakdown = asyncHandler(async (_req: Request, res: Response) => {
  const breakdown = await expenseService.getBreakdown();
  sendSuccess(res, 'Expense breakdown retrieved.', breakdown);
});
