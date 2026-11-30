import { test, type APIRequestContext } from '@playwright/test';
import { TIMEOUT } from './constants';

type RequestOptions = Parameters<APIRequestContext['get']>[1];

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  // Relative paths preserve /api/ when Playwright resolves baseURL.
  get(path: string, options?: RequestOptions) {
    return test.step(`GET ${path}`, () =>
      this.request.get(path.replace(/^\/+/, ''), { timeout: TIMEOUT, ...options }));
  }

  post(path: string, options?: RequestOptions) {
    return test.step(`POST ${path}`, () =>
      this.request.post(path.replace(/^\/+/, ''), { timeout: TIMEOUT, ...options }));
  }

  put(path: string, options?: RequestOptions) {
    return test.step(`PUT ${path}`, () =>
      this.request.put(path.replace(/^\/+/, ''), { timeout: TIMEOUT, ...options }));
  }

  delete(path: string, options?: RequestOptions) {
    return test.step(`DELETE ${path}`, () =>
      this.request.delete(path.replace(/^\/+/, ''), { timeout: TIMEOUT, ...options }));
  }
}
