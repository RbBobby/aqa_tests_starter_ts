import { randomUUID } from 'node:crypto';
import { test, expect } from '../fixtures';

test.describe('Пользователи', { tag: ['@api', '@users', '@regress'] }, () => {
  test('Вход с неизвестными данными отклонён', { tag: '@smoke' }, async ({ usersService }) => {
    const response = await usersService.verifyLogin(`missing-${randomUUID()}@example.com`, 'invalid-password');
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ responseCode: 404, message: 'User not found!' });
  });

  test('Для входа обязателен email', async ({ usersService }) => {
    const response = await usersService.verifyLoginWithoutEmail('invalid-password');
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      responseCode: 400,
      message: 'Bad request, email or password parameter is missing in POST request.',
    });
  });

  test('Вход с данными существующего пользователя', async ({ usersService }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
    test.skip(!email || !password, 'Задайте TEST_USER_EMAIL и TEST_USER_PASSWORD');
    const response = await usersService.verifyLogin(email!, password!);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ responseCode: 200, message: 'User exists!' });
  });

  test('Получение пользователя по email', async ({ usersService }) => {
    const email = process.env.TEST_USER_EMAIL;
    test.skip(!email, 'Задайте TEST_USER_EMAIL');
    const response = await usersService.getUser(email!);
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ responseCode: 200, user: { email } });
  });
});
