import { User } from './task';

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
