import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import prisma from '../../config/database';
import { env } from '../../config/env';
import { AppError } from '../../utils/response';
import { RegisterDto, LoginDto } from './auth.dto';
import { AuthUser } from '../../middlewares/authenticate';

const SALT_ROUNDS = 12;

const generateTokens = (user: AuthUser) => {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN as jwt.SignOptions['expiresIn'] }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions['expiresIn'] }
  );

  return { accessToken, refreshToken };
};

export const register = async (dto: RegisterDto) => {
  const existing = await prisma.user.findUnique({ where: { email: dto.email } });
  if (existing) throw new AppError('An account with this email already exists.', 409);

  const hashedPassword = await bcrypt.hash(dto.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      role: dto.role,
      phone: dto.phone,
    },
    select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
  });

  return user;
};

export const login = async (dto: LoginDto) => {
  const user = await prisma.user.findFirst({
    where: { email: dto.email, deletedAt: null },
  });

  if (!user) throw new AppError('Invalid email or password.', 401);
  if (user.status !== 'ACTIVE') throw new AppError('Your account has been suspended. Contact your administrator.', 403);

  const isMatch = await bcrypt.compare(dto.password, user.password);
  if (!isMatch) throw new AppError('Invalid email or password.', 401);

  const authUser: AuthUser = { id: user.id, email: user.email, role: user.role, name: user.name };
  const { accessToken, refreshToken } = generateTokens(authUser);

  // Store refresh token
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt } });

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  };
};

export const refreshTokens = async (token: string) => {
  let payload: { id: string };
  try {
    payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as { id: string };
  } catch {
    throw new AppError('Invalid or expired refresh token. Please log in again.', 401);
  }

  const stored = await prisma.refreshToken.findUnique({ where: { token } });
  if (!stored || stored.expiresAt < new Date()) {
    throw new AppError('Refresh token expired. Please log in again.', 401);
  }

  const user = await prisma.user.findFirst({
    where: { id: payload.id, status: 'ACTIVE', deletedAt: null },
  });
  if (!user) throw new AppError('User not found.', 404);

  // Rotate refresh token
  await prisma.refreshToken.deleteMany({
    where: { token: token },
  });

  const authUser: AuthUser = { id: user.id, email: user.email, role: user.role, name: user.name };
  const { accessToken, refreshToken: newRefreshToken } = generateTokens(authUser);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  await prisma.refreshToken.create({ data: { token: newRefreshToken, userId: user.id, expiresAt } });

  return { accessToken, refreshToken: newRefreshToken };
};

export const logout = async (token: string) => {
  await prisma.refreshToken.deleteMany({ where: { token } });
};
