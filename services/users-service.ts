import { ApiClient } from './api-client';

export class UsersService {
  constructor(private readonly apiClient: ApiClient) {}

  verifyLogin(email: string, password: string) {
    return this.apiClient.post('verifyLogin', { form: { email, password } });
  }

  verifyLoginWithoutEmail(password: string) {
    return this.apiClient.post('verifyLogin', { form: { password } });
  }

  getUser(email: string) {
    return this.apiClient.get('getUserDetailByEmail', { params: { email } });
  }
}
