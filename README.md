# API Tests — TypeScript + Playwright

Аналог Python-проекта `aqa_tests_starter` для API Automation Exercise.
Нужен Node.js 22+. Устанавливать браузеры для API-тестов не требуется.

## Установка и запуск

```bash
npm ci
npm run typecheck
npm test
```

```bash
npm run test:smoke
npm run test:brands
npm run test:products
npm run test:users
npm run test:list
npm run report
```

Тесты обращаются к внешнему API и требуют сети. Полный набор: `npm test`.
Playwright использует отдельный APIRequestContext для каждого теста и сам освобождает его.
Число параллельных воркеров ограничено двумя.

## Структура

```text
services/
  api-client.ts         # GET, POST, PUT, DELETE с шагами отчёта
  constants.ts          # базовый URL и таймаут
  brands-service.ts
  products-service.ts
  users-service.ts
tests/
  fixtures.ts           # внедрение клиента и сервисов
  global-setup.ts       # очистка результатов Allure перед прогоном
  api/
    brands.spec.ts
    products.spec.ts
    users.spec.ts
playwright.config.ts
tsconfig.json
```

Сервисы отправляют запросы; проверки HTTP-статуса и JSON находятся в тестах.
Параметризация сделана через циклы, маркеры pytest заменены тегами
`@api`, `@smoke`, `@regress`, `@brands`, `@products`, `@users`.
HTTP-статус и поле `responseCode` проверяются отдельно: API может вернуть
HTTP 200 при `responseCode: 400`, `404` или `405` в JSON.
Пути запросов относительные, чтобы сохранить `/api/` из базового URL.

## Переменные окружения

Базовый URL можно переопределить через `API_BASE_URL`.
Два положительных теста пользователей пропускаются без данных существующего
аккаунта. Остальные тесты работают без учётных данных.

Скопируйте `.env.example` в `.env`, заполните его и загрузите средствами Node.js:

```bash
cp .env.example .env
# Отредактируйте .env, затем:
NODE_OPTIONS=--env-file=.env npm test
```

Файл `.env` автоматически не загружается и исключён из Git.
Не добавляйте реальные пароли в исходный код.

## Отчёты

HTML-отчёт Playwright: `npm run report`.
Шаги HTTP-запросов попадают в оба отчёта. При сбое сохраняется trace.
Результаты Allure очищаются перед каждым прогоном.

Для Allure CLI нужна Java 8+:

```bash
npm run allure:generate
npm run allure:open
```

## Задача для собеседования: API-фикстуры

**Время:** 10–15 минут. **Стек:** TypeScript, Playwright.

Реализуйте одну фикстуру `apiClient` в `tests/fixtures.ts`.
Готовую реализацию этой фикстуры можно удалить и написать заново.
Остальные фикстуры менять не нужно.

1. Получите встроенную фикстуру Playwright `request`.
2. Создайте экземпляр готового класса `ApiClient` из `services/api-client.ts`
   и передайте его в тест через `use`. Укажите тип фикстуры.
3. Напишите тест, который получает `apiClient`, отправляет GET-запрос
   на `brandsList` и проверяет, что HTTP-статус ответа равен `200`.

**Готово, если:** тест использует `apiClient` из аргументов тестовой функции
и проходит. Для запуска требуется доступ к сети.

**Вопрос для обсуждения:** зачем в фикстуре нужен `use`?

## Документация

- [Playwright API testing](https://playwright.dev/docs/api-testing)
- [Automation Exercise API](https://automationexercise.com/api_list)
- [Allure Playwright](https://allurereport.org/docs/playwright/)
# aqa_tests_starter_ts
