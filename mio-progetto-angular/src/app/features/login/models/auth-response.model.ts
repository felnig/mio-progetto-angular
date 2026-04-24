import { User } from './user.model';

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: User;
  message?: string;
  code?: string;
}
