import { test as base, expect } from '@playwright/test';
import { ApiClient } from '../services/api-client';
import { BrandsService } from '../services/brands-service';
import { ProductsService } from '../services/products-service';
import { UsersService } from '../services/users-service';

type Fixtures = {
  apiClient: ApiClient;
  brandsService: BrandsService;
  productsService: ProductsService;
  usersService: UsersService;
};

export const test = base.extend<Fixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  brandsService: async ({ apiClient }, use) => {
    await use(new BrandsService(apiClient));
  },
  productsService: async ({ apiClient }, use) => {
    await use(new ProductsService(apiClient));
  },
  usersService: async ({ apiClient }, use) => {
    await use(new UsersService(apiClient));
  },
});

// Playwright creates and disposes the request context for each test.
export { expect };
