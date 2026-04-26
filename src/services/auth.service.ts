import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { prisma } from '../db';
import { LoginDto } from '../dtos/login.dto';
import { config } from '../env.config';

interface ExtendedError extends Error {
  status?: number;
}

class AuthService {
  login = async (data: LoginDto) => {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (!user || !user.isActive) {
      const error = new Error('Неверный email или пароль') as ExtendedError;

      error.status = 401;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      const error = new Error('Неверный email или пароль') as ExtendedError;

      error.status = 401;
      throw error;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, {
      expiresIn: '48h',
    });

    const { password, ...userResponse } = user;
    return { token, user: userResponse };
  };
}
export const authService = new AuthService();
