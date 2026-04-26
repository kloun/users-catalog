import { Router } from 'express';

import { authController } from '@src/controllers/auth.controller';
import { userController } from '@src/controllers/user.controller';
import { LoginSchema } from '@src/dtos//login.dto';
import { RegisterSchema } from '@src/dtos/register.dto';
import { auth, isAdmin } from '@src/middlewares/auth.middleware';
import { validate } from '@src/middlewares/validate.middleware';

const router = Router();

/**
 * 1. Регистрация пользователя
 * Доступ: Открытый
 */
router.post('/register', validate(RegisterSchema), authController.register);

/**
 * 2. Авторизация пользователя
 * Доступ: Открытый
 */
router.post('/login', validate(LoginSchema), authController.login);

/**
 * 4. Получение списка пользователей
 * Доступ: Только ADMIN
 */
router.get('/', auth, isAdmin, userController.getAll);

/**
 * 3. Получение пользователя по ID
 * Доступ: ADMIN или владелец профиля (проверка внутри контроллера)
 */
router.get('/:id', auth, userController.getById);

/**
 * 5. Блокировка пользователя
 * Доступ: ADMIN или владелец профиля (проверка внутри контроллера)
 */
router.patch('/:id/block', auth, userController.block);

/**
 * 5. Блокировка пользователя
 * Доступ: ADMIN или владелец профиля (проверка внутри контроллера)
 */
router.patch('/:id/unblock', auth, userController.unblock);

router.post('/logout', auth, authController.logout);

export default router;
