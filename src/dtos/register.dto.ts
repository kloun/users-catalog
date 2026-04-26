import { z } from 'zod';

export const RegisterSchema = z.object({
  fio: z.string().min(2, 'ФИО слишком короткое'),
  email: z.string().email('Неверный формат email'),
  password: z.string().min(6, 'Пароль должен быть не менее 6 символов'),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Дата должна быть в формате ГГГГ-ММ-ДД'),
  role: z.enum(['admin', 'user']).default('user'),
});

export type RegisterUserDto = z.infer<typeof RegisterSchema>;
