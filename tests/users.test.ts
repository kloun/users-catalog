import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '@src/server';
import { prisma } from '@src/db';
import { UserResponseDto } from '@src/dtos/user.response.dto';

interface AuthResponse {
  token: string;
  user: UserResponseDto;
}


describe('Интеграционные тесты User API', () => {
  let adminToken: string;
  let userToken: string;
  let userId: string;

  // Чистим базу перед прогоном, чтобы тесты были детерминированными
  beforeAll(async () => {
    await prisma.user.deleteMany({
      where: { email: { in: ['admin@test.com', 'user@test.com'] } }
    });
  });

  // 1. Тест регистрации
  it('Пункт 1: Регистрация (Admin & User)', async () => {
    const adminRes = await request(app)
      .post('/users/register')
      .send({
        fio: 'Admin Adminov',
        email: 'admin@test.com',
        password: 'password123',
        birthDate: '1980-01-01',
        role: 'admin'
      });

    expect(adminRes.status).toBe(201);

    const userRes = await request(app)
      .post('/users/register')
      .send({
        fio: 'User Userov',
        email: 'user@test.com',
        password: 'password123',
        birthDate: '1995-05-05',
        role: 'user'
      });

    const body = userRes.body as UserResponseDto;
    userId = body.id;

    expect(userRes.status).toBe(201);
  });

  // 2. Тест авторизации (Получение токенов)
  it('Пункт 2: Авторизация (Логин)', async () => {
    const res = await request(app)
      .post('/users/login')
      .send({ email: 'admin@test.com', password: 'password123' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    const loginAdminBody = res.body as AuthResponse
    adminToken = loginAdminBody.token;

  const jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;
  expect(adminToken).toMatch(jwtRegex);
    const resUser = await request(app)
      .post('/users/login')
      .send({ email: 'user@test.com', password: 'password123' });
    const loginUserBody = resUser.body as AuthResponse;
    userToken = loginUserBody.token;

    expect(userToken).toMatch(jwtRegex);
  });

  // 3. Тест доступа по ID
  it('Пункт 3: Получение по ID (Права доступа)', async () => {
    // Юзер пытается посмотреть чужой профиль (Админа) -> 403
    const forbiddenRes = await request(app)
      .get(`/users/какой-то-id`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(forbiddenRes.status).toBe(403);

    // Админ смотрит любого юзера -> 200
    const adminAccess = await request(app)
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminAccess.status).toBe(200);
    const adminAccessBody = adminAccess.body as UserResponseDto
    expect(adminAccessBody.email).toBe('user@test.com');
  });

  // 4. Список пользователей
  it('Пункт 4: Список всех (Только для админа)', async () => {
    const res = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(403);

    const adminRes = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminRes.status).toBe(200);
    expect(Array.isArray(adminRes.body)).toBe(true);
  });

  // 5. Блокировка
  it('Пункт 5: Блокировка и разблокировка', async () => {
    const res = await request(app)
      .patch(`/users/${userId}/block`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);

    // Проверяем, что заблокированный не может залогиниться
    const loginRes = await request(app)
      .post('/users/login')
      .send({ email: 'user@test.com', password: 'password123' });
    expect(loginRes.status).toBe(401);

    const unblockRes = await request(app)
      .patch(`/users/${userId}/unblock`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(unblockRes.status).toBe(200);


    const loginRes2 = await request(app)
      .post('/users/login')
      .send({ email: 'user@test.com', password: 'password123' });
    expect(loginRes2.status).toBe(200);
  });
});
