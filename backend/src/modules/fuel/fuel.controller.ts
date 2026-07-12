import { Request, Response } from 'express';
import * as fuelService from './fuel.service';
import { createFuelLogDto, fuelQueryDto } from './fuel.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = fuelQueryDto.parse(req.query);
  const { fuelLogs, total } = await fuelService.getAll(query);
  sendSuccess(res, 'Fuel logs retrieved.', fuelLogs, 200, { total, page: query.page, limit: query.limit });
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const log = await fuelService.getById(req.params.id);
  sendSuccess(res, 'Fuel log retrieved.', log);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createFuelLogDto.parse(req.body);
  const log = await fuelService.create(dto, req.user!.id);
  sendSuccess(res, 'Fuel log recorded successfully.', log, 201);
});

export const getStats = asyncHandler(async (req: Request, res: Response) => {
  const stats = await fuelService.getStats(req.query.vehicleId as string);
  sendSuccess(res, 'Fuel statistics retrieved.', stats);
});
