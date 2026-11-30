import { ApiClient } from './api-client';

export class BrandsService {
  constructor(private readonly apiClient: ApiClient) {}

  getBrands() {
    return this.apiClient.get('brandsList');
  }

  updateBrands(form?: Record<string, string>) {
    return this.apiClient.put('brandsList', { form });
  }
}
