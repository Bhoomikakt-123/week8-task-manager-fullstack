import { apiService } from './api';
import { AuthResponse } from '../types/auth';

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  const data = await apiService.login(email, password);
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
}

export async function registerUser(name: string, email: string, password: string) {
  return apiService.register(name, email, password);
}

export async function logoutUser() {
  return apiService.logout();
}
