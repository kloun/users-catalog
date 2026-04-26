import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string().min(1, 'Введите пароль'),
});

export type LoginDto = z.infer<typeof LoginSchema>;
