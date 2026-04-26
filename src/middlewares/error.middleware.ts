import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction,
) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: 'error',
      message: 'Ошибка валидации данных',
      errors: err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  const statusCode =
    'status' in err && typeof err.status === 'number' ? err.status : 400;

  return res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Внутренняя ошибка сервера',
  });
};
