import { Request, Response } from 'express';
import * as tripService from './trip.service';
import { createTripDto, completeTripDto, tripQueryDto } from './trip.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const query = tripQueryDto.parse(req.query);
  const { trips, total } = await tripService.getAll(query);
  sendSuccess(res, 'Trips retrieved.', trips, 200, { total, page: query.page, limit: query.limit });
});

export const getById = asyncHandler(async (req: Request, res: Response) => {
  const trip = await tripService.getById(req.params.id);
  sendSuccess(res, 'Trip retrieved.', trip);
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const dto = createTripDto.parse(req.body);
  const trip = await tripService.create(dto, req.user!.id);
  sendSuccess(res, 'Trip created successfully.', trip, 201);
});

export const dispatch = asyncHandler(async (req: Request, res: Response) => {
  const trip = await tripService.dispatch(req.params.id);
  sendSuccess(res, 'Trip dispatched. Vehicle and driver are now On Trip.', trip);
});

export const complete = asyncHandler(async (req: Request, res: Response) => {
  const dto = completeTripDto.parse(req.body);
  const trip = await tripService.complete(req.params.id, dto);
  sendSuccess(res, 'Trip completed. Vehicle and driver are now Available.', trip);
});

export const cancel = asyncHandler(async (req: Request, res: Response) => {
  const trip = await tripService.cancel(req.params.id);
  sendSuccess(res, 'Trip cancelled.', trip);
});
