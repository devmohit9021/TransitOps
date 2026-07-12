import { Request, Response, NextFunction } from 'express';
import * as authService from './auth.service';
import { registerDto, loginDto, refreshTokenDto } from './auth.dto';
import { sendSuccess } from '../../utils/response';
import { asyncHandler } from '../../utils/asyncHandler';

export const register = asyncHandler(async (req: Request, res: Response) => {
  const dto = registerDto.parse(req.body);
  const user = await authService.register(dto);
  sendSuccess(res, 'Account created successfully.', user, 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const dto = loginDto.parse(req.body);
  const result = await authService.login(dto);
  sendSuccess(res, 'Logged in successfully.', result);
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = refreshTokenDto.parse(req.body);
  const tokens = await authService.refreshTokens(refreshToken);
  sendSuccess(res, 'Tokens refreshed.', tokens);
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (refreshToken) await authService.logout(refreshToken);
  sendSuccess(res, 'Logged out successfully.');
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  sendSuccess(res, 'User profile retrieved.', req.user);
});
