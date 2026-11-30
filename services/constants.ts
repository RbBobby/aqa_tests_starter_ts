export const BASE_URL = (process.env.API_BASE_URL ?? 'https://automationexercise.com/api/').replace(/\/?$/, '/');
export const TIMEOUT = 30_000;
export const MESSAGE_METHOD_NOT_SUPPORTED = 'This request method is not supported.';
