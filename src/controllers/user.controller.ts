import { NextFunction, Request, Response } from 'express';

import { userService } from '@src/services/user.service';

export class UserController {
  getById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { id } = req.params;
      const currentUser = req.user; // данные из auth middleware

      if (currentUser?.role !== 'admin' && currentUser?.id !== id) {
        return res
          .status(403)
          .json({ message: 'Нет прав для просмотра этого профиля' });
      }

      const user = await userService.getById(id);
      return res.json(user);
    } catch (error) {
      next(error);
    }
  };

  // Пункт 4: Получение списка (Только для админа)
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Даже если на роуте стоит isAdmin middleware, внутри контроллера
      // проверка лишней не бывает для полной безопасности
      if (req.user?.role !== 'admin') {
        return res
          .status(403)
          .json({ message: 'Доступ только для администраторов' });
      }

      const users = await userService.getAllUsers();
      return res.json(users);
    } catch (error) {
      next(error);
    }
  };

  // Пункт 5: Блокировка (Админ или сам себя)
  block = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { id } = req.params;
      const currentUser = req.user;

      if (currentUser?.role !== 'admin' && currentUser?.id !== id) {
        return res
          .status(403)
          .json({ message: 'Недостаточно прав для выполнения действия' });
      }

      // Блокировка = установка isActive: false
      const updatedUser = await userService.blockUser(id, false);
      return res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  };
  unblock = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { id } = req.params;
      const currentUser = req.user!;

      // Проверка прав: админ или владелец
      if (currentUser.role !== 'admin' && currentUser.id !== id) {
        return res.status(403).json({ message: 'Недостаточно прав' });
      }

      // Вызываем сервис с параметром true
      const user = await userService.blockUser(id, true);
      return res.json({ message: 'Пользователь разблокирован', user });
    } catch (error) {
      next(error);
    }
  };
}

export const userController = new UserController();
