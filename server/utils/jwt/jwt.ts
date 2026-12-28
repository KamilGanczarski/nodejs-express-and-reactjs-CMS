import jwt from 'jsonwebtoken';
import { Response } from 'express';
import { createTokenUser } from './createTokenUser';
import { convertPermissionNumberToArray } from '../../controllers/api/permission';
import { compareDates } from '../date/index';
import { TokenUser, UserModel } from '../../interfaces/interfaces';

const getJwtSecret = (): string => {
  if (!process?.env?.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return process.env.JWT_SECRET;
}

const getJwtLifetime = (): number => {
  const lifetimeMs = Number(process.env.SESSION_TTL) * 100;
  if (!Number.isFinite(lifetimeMs) || lifetimeMs <= 0) {
    throw new Error('SESSION_TTL must be a positive number of milliseconds');
  }

  return lifetimeMs / 1000;
}

export const createJWT = ({ payload }: { payload: { user: TokenUser } }) => {
  const token = jwt.sign(payload, getJwtSecret(), {
    expiresIn: getJwtLifetime(),
  });

  return token;
}

export const isTokenValid = ({ token }: { token: string }) => <jwt.UserJwtPayload>jwt.verify(token, getJwtSecret());

export const attachCookiesToResponse = ({ res, user }: { res: Response; user: TokenUser }) => {
  const token = createJWT({ payload: { user } });
  const expirationTime = Number(process.env.SESSION_TTL);

  res.cookie('token', token, {
    httpOnly: true,
    expires: new Date(Date.now() + expirationTime),
    secure: process.env.NODE_ENV === 'production',
    sameSite: "lax"
  });
}

/**
 * Create new token
 * @param {*} user User object get from db
 * @returns String token
 */
export const createToken = async (res: Response, user: UserModel) => {
  let tokenUser = createTokenUser(user);
  tokenUser.permissions = await convertPermissionNumberToArray(
    tokenUser.permission
  );

  // Convert timestamp from pgsql to js date
  const passwordExpiryDate = new Date(tokenUser.passwordExpiryDate);
  tokenUser.changePassword = compareDates(passwordExpiryDate, new Date);
  attachCookiesToResponse({ res, user: { ...tokenUser } });
  return tokenUser;
}
