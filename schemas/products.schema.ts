// ДЗ: реализуйте Zod-схемы по примеру brands.schema.ts.
// 1. Создайте productSchema для одного товара:
//    id — положительное целое число;
//    name, price, brand — строки, непустые после trim();
//    category — вложенный объект (изучите JSON ответа productsList).
// 2. Создайте productsResponseSchema: responseCode = 200, products — массив товаров.
// 3. Выведите типы Product и ProductsResponse через z.infer.
// 4. Подключите .parse() в tests/api/products.spec.ts и в тесте товаров бренда
//    из tests/api/brands.spec.ts. Сохраните проверки бизнес-правил.
// Не используйте z.any() или z.unknown() вместо описания структуры.

export {};
