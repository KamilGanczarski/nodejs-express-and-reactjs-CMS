import { StatusCodes } from 'http-status-codes';
import { CustomAPIError } from '../errors/custom-api';
import { ErrorRequestHandler } from 'express';

export const errorHandlerMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    res.status(err.statusCode || StatusCodes.BAD_REQUEST).json({ msg: err.message })
    return;
  }

  res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .send({ msg: 'Something went wrong try again later' })
}
