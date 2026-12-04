import { NextFunction, Response } from 'express';
import { AuthorizeUserRequest } from '../interfaces/interfaces';

export default (req: AuthorizeUserRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).send({ error: 'You must be logged in' });
  }

  next();
}
