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

## Запуск в Docker

Образ предназначен для существующих API-тестов: браузеры не устанавливаются.

```bash
docker build -t aqa-tests .
docker run --rm aqa-tests
```

Для запуска отдельного набора переопределите команду:

```bash
docker run --rm aqa-tests npm run test:products
docker run --rm aqa-tests npm run typecheck
```

Для передачи переменных окружения и сохранения отчётов на хосте:

```bash
docker run --rm --env-file .env \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  -v "$(pwd)/allure-results:/app/allure-results" \
  aqa-tests
```

Файл `.env` создаётся отдельно по `.env.example` и не включается в образ.
Тестам нужен доступ к внешнему API. Результаты Allure сохраняются, но Java
для генерации Allure HTML в образ не установлена; отчёт можно собрать на хосте.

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

## Zod: brands и домашнее задание по products

Zod-схемы находятся в `schemas/`. В `brands.schema.ts` описаны бренд,
ответ списка брендов и ответ на неподдерживаемый PUT. Тесты brands вызывают
`.parse(await response.json())`: некорректный JSON приводит к падению теста
с указанием проблемного поля, а результат получает тип из схемы.
HTTP-статус проверяется отдельно, бизнес-проверки остаются в тестах.
Типы `Brand` и `BrandsResponse` выведены через `z.infer`.

**ДЗ:** заполните `schemas/products.schema.ts` по примеру brands.
Опишите все поля товара, включая вложенную структуру `category` по реальному
ответу API. Подключите схему во всех тестах products и в тесте товаров бренда.
Замените ручные проверки структуры вызовом `.parse()`, сохранив проверки
количества, уникальности ID и принадлежности бренду.

**Готово, если:** `npm run typecheck`, `npm run test:brands` и
`npm run test:products` проходят, а схема отклоняет отсутствующие обязательные
поля, неправильные типы, неположительный или дробный ID и пустые строки.
До выполнения ДЗ тесты products продолжают использовать ручные проверки.

Справочник: [Zod: схемы и валидация](https://zod.dev/api).
