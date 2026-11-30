import { test, expect } from '../fixtures';
import { MESSAGE_METHOD_NOT_SUPPORTED } from '../../services/constants';

test.describe('Бренды', { tag: ['@api', '@brands', '@regress'] }, () => {
  test('Список содержит больше 10 брендов', { tag: '@smoke' }, async ({ brandsService }) => {
    const response = await brandsService.getBrands();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.brands)).toBe(true);
    expect(body.brands.length).toBeGreaterThan(10);
  });

  for (const field of ['id', 'brand']) {
    test(`У каждого бренда есть поле ${field}`, async ({ brandsService }) => {
      const response = await brandsService.getBrands();
      expect(response.status()).toBe(200);
      const { brands } = await response.json();
      expect(brands.length).toBeGreaterThan(0);
      for (const brand of brands) expect(brand).toHaveProperty(field);
    });
  }

  for (const brandName of ['Polo', 'H&M', 'Madame', 'Mast & Harbour']) {
    test(`Бренд ${brandName} присутствует в каталоге`, async ({ brandsService }) => {
      const response = await brandsService.getBrands();
      expect(response.status()).toBe(200);
      const { brands } = await response.json();
      expect(brands.map((brand: { brand: string }) => brand.brand)).toContain(brandName);
    });
  }

  for (const brandName of ['Polo', 'H&M', 'Madame']) {
    test(`У бренда ${brandName} есть корректные товары`, async ({ brandsService, productsService }) => {
      const brandsResponse = await brandsService.getBrands();
      const productsResponse = await productsService.getProducts();
      expect(brandsResponse.status()).toBe(200);
      expect(productsResponse.status()).toBe(200);
      const { brands } = await brandsResponse.json();
      const { products } = await productsResponse.json();
      expect(brands.map((brand: { brand: string }) => brand.brand)).toContain(brandName);
      const selected = products.filter((product: { brand: string }) => product.brand === brandName);
      expect(selected.length).toBeGreaterThan(0);
      const ids = [];
      for (const product of selected) {
        expect(Number.isInteger(product.id)).toBe(true);
        expect(product.id).toBeGreaterThan(0);
        expect(typeof product.name).toBe('string');
        expect(product.name.trim()).not.toBe('');
        ids.push(product.id);
      }
      expect(new Set(ids).size).toBe(ids.length);
    });
  }

  test('PUT списка брендов не поддерживается', async ({ brandsService }) => {
    const response = await brandsService.updateBrands();
    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
      responseCode: 405,
      message: MESSAGE_METHOD_NOT_SUPPORTED,
    });
  });
});
