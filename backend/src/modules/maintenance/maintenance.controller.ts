import { Request, Response } from 'express';
import * as maintenanceService from './maintenance.service';
import { createMaintenanceDto, completeMaintenanceDto, maintenanceQueryDto } from './maintenance.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = maintenanceQueryDto.parse(req.query);
  const { records, total } = await maintenanceService.getAll(query);
  sendSuccess(res, 'Maintenance records retrieved.', records, 200, { total, page: query.page, limit: query.limit });
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const record = await maintenanceService.getById(req.params.id);
  sendSuccess(res, 'Maintenance record retrieved.', record);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createMaintenanceDto.parse(req.body);
  const record = await maintenanceService.create(dto);
  sendSuccess(res, 'Maintenance record created. Vehicle status set to In Shop.', record, 201);
});

export const complete = asyncHandler(async (req: Request, res: Response) => {
  const dto = completeMaintenanceDto.parse(req.body);
  const record = await maintenanceService.complete(req.params.id, dto);
  sendSuccess(res, 'Maintenance completed. Vehicle status restored to Available.', record);
});

export const cancel = asyncHandler(async (req: Request, res: Response) => {
  const record = await maintenanceService.cancel(req.params.id);
  sendSuccess(res, 'Maintenance cancelled. Vehicle status restored to Available.', record);
});
