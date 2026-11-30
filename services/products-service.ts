import { ApiClient } from './api-client';

export class ProductsService {
  constructor(private readonly apiClient: ApiClient) {}

  getProducts() {
    return this.apiClient.get('productsList');
  }
}
