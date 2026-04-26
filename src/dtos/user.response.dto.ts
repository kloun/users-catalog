import { Role } from '@prisma-client';

export interface UserResponseDto {
  id: string; // UUID строка
  fio: string;
  email: string;
  role: Role; // Используем enum из Prisma ('admin' | 'user')
  isActive: boolean;
  birthDate: Date; // Объект даты
  createdAt: Date;
}
