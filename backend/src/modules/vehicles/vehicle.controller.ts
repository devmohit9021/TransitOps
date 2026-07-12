import { Request, Response } from 'express';
import * as vehicleService from './vehicle.service';
import { createVehicleDto, updateVehicleDto, vehicleQueryDto } from './vehicle.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = vehicleQueryDto.parse(req.query);
  const { vehicles, total } = await vehicleService.getAll(query);
  sendSuccess(res, 'Vehicles retrieved.', vehicles, 200, {
    total,
    page: query.page,
    limit: query.limit,
  });
});

export const getAvailable = asyncHandler(async (_req: Request, res: Response) => {
  const vehicles = await vehicleService.getAvailable();
  sendSuccess(res, 'Available vehicles retrieved.', vehicles);
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const vehicle = await vehicleService.getById(req.params.id);
  sendSuccess(res, 'Vehicle retrieved.', vehicle);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createVehicleDto.parse(req.body);
  const vehicle = await vehicleService.create(dto);
  sendSuccess(res, 'Vehicle registered successfully.', vehicle, 201);
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const dto = updateVehicleDto.parse(req.body);
  const vehicle = await vehicleService.update(req.params.id, dto);
  sendSuccess(res, 'Vehicle updated successfully.', vehicle);
});

export const retire = asyncHandler(async (req: Request, res: Response) => {
  const vehicle = await vehicleService.retire(req.params.id);
  sendSuccess(res, 'Vehicle retired successfully.', vehicle);
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await vehicleService.remove(req.params.id);
  sendSuccess(res, 'Vehicle deleted successfully.');
});
