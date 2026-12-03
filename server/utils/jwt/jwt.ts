import jwt from 'jsonwebtoken';
import { createTokenUser } from './createTokenUser';
import { convertPermissionNumberToArray } from '../../controllers/api/permission';
import { compareDates } from '../date/index';

export const createJWT = ({ payload }) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_LIFETIME,
  });
  return token;
}

export const isTokenValid = ({ token }) => jwt.verify(token, process.env.JWT_SECRET);

export const attachCookiesToResponse = ({ res, user }) => {
  const token = createJWT({ payload: { user } });
  
  const oneDay = 86400000;

  res.cookie('token', token, {
    httpOnly: true,
    expires: new Date(Date.now() + oneDay),
    secure: process.env.NODE_ENV === 'production',
    signed: true
  });

  return token;
}

/**
 * Create new token
 * @param {*} user User object get from db
 * @returns String token
 */
export const createToken = async (res, user) => {
  let tokenUser: any = createTokenUser(user);

  tokenUser.permissions = await convertPermissionNumberToArray(
    tokenUser.permission
  );

  // Convert timestamp from pgsql to js date
  const passwordExpiryDate = new Date(tokenUser.passwordExpiryDate);
  tokenUser.changePassword = compareDates(passwordExpiryDate, new Date);
  return attachCookiesToResponse({ res, user: { ...tokenUser } });
}
