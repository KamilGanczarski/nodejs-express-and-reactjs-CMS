import { Response } from 'express';
import { AuthorizeUserRequest } from '../interfaces/interfaces';

export const notFoundMiddleware = (req: AuthorizeUserRequest, res: Response) => {
    res.status(404).send('Route does not exist');
}
