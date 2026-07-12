import { Request, Response } from 'express';
import * as dashboardService from './dashboard.service';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getKPIs = asyncHandler(async (_req: Request, res: Response) => {
  const kpis = await dashboardService.getKPIs();
  sendSuccess(res, 'Dashboard KPIs retrieved.', kpis);
});

export const getRevenueOverview = asyncHandler(async (_req: Request, res: Response) => {
  const data = await dashboardService.getRevenueOverview();
  sendSuccess(res, 'Revenue overview retrieved.', data);
});

export const getAnalytics = asyncHandler(async (_req: Request, res: Response) => {
  const data = await dashboardService.getAnalytics();
  sendSuccess(res, 'Analytics retrieved.', data);
});
