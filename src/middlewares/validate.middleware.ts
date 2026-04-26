import { NextFunction, Request, Response } from 'express';
import { z, ZodError } from 'zod';

// Используем тип прямо из пространства имен z
export const validate =
  (schema: z.ZodObject<z.ZodRawShape>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          status: 'error',
          message: 'Ошибка валидации',
          errors: error.issues.map((i) => ({
            path: i.path.join('.'),
            message: i.message,
          })),
        });
      }
      next(error);
    }
  };
