import bcrypt from 'bcrypt';

import { prisma } from '@src/db';
import { RegisterUserDto } from '@src/dtos/register.dto';
import { UserResponseDto } from '@src/dtos/user.response.dto';

class UserService {
  registerUser = async (data: RegisterUserDto): Promise<UserResponseDto> => {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      throw new Error('Пользователь с таким Email уже существует');
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);
    const newUser = await prisma.user.create({
      data: {
        fio: data.fio,
        email: data.email,
        password: hashedPassword,
        birthDate: new Date(data.birthDate),
        role: data.role,
        isActive: true,
      },
      select: {
        id: true,
        fio: true,
        email: true,
        role: true,
        isActive: true,
        birthDate: true,
      },
    });
    return newUser as UserResponseDto;
  };

  getAllUsers = async (): Promise<UserResponseDto[]> => {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        fio: true,
        email: true,
        role: true,
        isActive: true,
        birthDate: true,
      },
    });
    return users as UserResponseDto[];
  };

  getById = async (userId: string): Promise<UserResponseDto> => {
    const user = await prisma.user.findUnique({
      select: {
        id: true,
        fio: true,
        email: true,
        role: true,
        isActive: true,
        birthDate: true,
      },
      where: {
        id: userId,
      },
    });
    if (user == null) {
      throw new Error('Пользователь не найден');
    }
    return user as UserResponseDto;
  };

  blockUser = async (
    userId: string,
    active: boolean = false,
  ): Promise<UserResponseDto> => {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isActive: active },
      select: {
        id: true,
        fio: true,
        email: true,
        role: true,
        isActive: true,
        birthDate: true,
      },
    });
    return updatedUser as UserResponseDto;
  };
}

export const userService = new UserService();
