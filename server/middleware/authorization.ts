import { NextFunction, Response } from 'express';
import { AuthorizeUserRequest, TokenUser } from '../interfaces/interfaces';
import CustomError from '../errors';
import { checkPermission } from '../controllers/api/permission';
import { pagePermission } from '../utils/permission';
import { isTokenValid } from '../utils/jwt/jwt';

export const authenticateUser = async (req: AuthorizeUserRequest, res: Response, next: NextFunction ) => {
  let token;
  // check header
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer')) {
    token = authHeader.split(' ')[1];
  // Check cookies
  } else if (req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    throw new CustomError.UnauthenticatedError('Authentication invalid');
  }

  try {
    const payload = isTokenValid({ token });
    // Attach the user and his permissions to the req object
    req.user = {
      userId: payload.user.userId,
      login: payload.user.login,
      permission: payload.user.permission,
      role: payload.user.role,
      passwordExpiryDate: payload.user.passwordExpiryDate,
      permissions: payload.user.permissions,
      changePassword: payload.user.changePassword
    }

    next();
  } catch (error) {
    throw new CustomError.UnauthenticatedError('Authentication invalid');
  }
}

export const authorizePermissions = (permission: string) => {
  return async (req: AuthorizeUserRequest, res: Response, next: NextFunction) => {
    if (!await checkPermission(req.user as TokenUser, permission)) {
      throw new CustomError.UnauthenticatedError(
        'Unauthorized to access this route'
      )
    }
    next();
  }
}

// Check permission to access to page
export const authorizeToPage = async (req: AuthorizeUserRequest, res: Response, next: NextFunction) => {
  // Allow for user with permission to manage pages
  if (authorizePermissions('MANAGE_PAGES')) {
    next();
  // Allow if user has specyfic permission
  } else if (await pagePermission(req.query.page as string, req.user as TokenUser)) {
    next();
  } else {
    throw new CustomError.UnauthenticatedError(
      'Unauthorized to access this route'
    )
  }
}
