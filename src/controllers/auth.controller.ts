import { NextFunction, Request, Response } from 'express';

import { LoginDto } from '@src/dtos/login.dto';
import { RegisterUserDto } from '@src/dtos/register.dto';
import { authService } from '@src/services/auth.service';
import { userService } from '@src/services/user.service';

export class AuthController {
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await userService.registerUser(req.body as RegisterUserDto);
      return res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await authService.login(req.body as LoginDto);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  };
  logout = (req: Request, res: Response) => {
    // В идеале здесь можно добавить токен в Blacklist (но это усложнение)
    // Для твоего ТЗ достаточно просто вернуть успех
    return res.json({
      message: 'Вы успешно вышли из системы. Удалите токен на клиенте.',
    });
  };
}

export const authController = new AuthController();
