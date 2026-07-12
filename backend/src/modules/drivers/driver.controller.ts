import { Request, Response } from 'express';
import * as driverService from './driver.service';
import { createDriverDto, updateDriverDto, driverQueryDto } from './driver.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = driverQueryDto.parse(req.query);
  const { drivers, total } = await driverService.getAll(query);
  sendSuccess(res, 'Drivers retrieved.', drivers, 200, { total, page: query.page, limit: query.limit });
});

export const getAvailable = asyncHandler(async (_req: Request, res: Response) => {
  const drivers = await driverService.getAvailable();
  sendSuccess(res, 'Available drivers retrieved.', drivers);
});

export const getLicenseAlerts = asyncHandler(async (_req: Request, res: Response) => {
  const drivers = await driverService.getLicenseAlerts();
  sendSuccess(res, 'License alerts retrieved.', drivers);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const driver = await driverService.getById(req.params.id);
  sendSuccess(res, 'Driver retrieved.', driver);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createDriverDto.parse(req.body);
  const driver = await driverService.create(dto);
  sendSuccess(res, 'Driver registered successfully.', driver, 201);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const dto = updateDriverDto.parse(req.body);
  const driver = await driverService.update(req.params.id, dto);
  sendSuccess(res, 'Driver updated.', driver);
});

export const suspend = asyncHandler(async (req: Request, res: Response) => {
  const driver = await driverService.suspend(req.params.id);
  sendSuccess(res, 'Driver suspended.', driver);
});

export const activate = asyncHandler(async (req: Request, res: Response) => {
  const driver = await driverService.activate(req.params.id);
  sendSuccess(res, 'Driver activated.', driver);
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await driverService.remove(req.params.id);
  sendSuccess(res, 'Driver removed.');
});
