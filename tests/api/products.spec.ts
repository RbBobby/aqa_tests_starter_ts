import { test, expect } from '../fixtures';

// TODO (ДЗ): импортировать productsResponseSchema из schemas/products.schema.ts
// и валидировать JSON через .parse() во всех тестах этого файла.
// Ручные проверки структуры заменить схемой, проверки количества и уникальности оставить.

test.describe('Товары', { tag: ['@api', '@products', '@regress'] }, () => {
  test('Список содержит больше 33 товаров', { tag: '@smoke' }, async ({ productsService }) => {
    const response = await productsService.getProducts();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(33);
  });

  test('ID всех товаров уникальны', async ({ productsService }) => {
    const response = await productsService.getProducts();
    expect(response.status()).toBe(200);
    const { products } = await response.json();
    expect(products.length).toBeGreaterThan(0);
    const ids = products.map((product: { id: number }) => product.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const [field, type] of [
    ['id', 'number'], ['name', 'string'], ['price', 'string'],
    ['brand', 'string'], ['category', 'object'],
  ]) {
    test(`Поле ${field} есть и имеет корректное значение у всех товаров`, async ({ productsService }) => {
      const response = await productsService.getProducts();
      expect(response.status()).toBe(200);
      const { products } = await response.json();
      expect(products.length).toBeGreaterThan(0);
      for (const product of products) {
        expect(product).toHaveProperty(field);
        const value = product[field];
        expect(typeof value).toBe(type);
        if (field === 'id') {
          expect(Number.isInteger(value)).toBe(true);
          expect(value).toBeGreaterThan(0);
        } else if (type === 'string') {
          expect(value.trim()).not.toBe('');
        } else {
          expect(value).not.toBeNull();
          expect(Array.isArray(value)).toBe(false);
          expect(Object.keys(value).length).toBeGreaterThan(0);
        }
      }
    });
  }
});
