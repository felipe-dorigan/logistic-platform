import { apiClient } from '@/services/api/client';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from '@/domains/auth/types/auth.types';

const AUTH_PREFIX = '/auth';

export const authService = {
  login: (payload: LoginRequest) =>
    apiClient.post<LoginResponse>(`${AUTH_PREFIX}/login`, payload),

  register: (payload: RegisterRequest) =>
    apiClient.post<RegisterResponse>(`${AUTH_PREFIX}/register`, payload),

  forgotPassword: (payload: ForgotPasswordRequest) =>
    apiClient.post<void>(`${AUTH_PREFIX}/forgot-password`, payload),

  resetPassword: (payload: ResetPasswordRequest) =>
    apiClient.post<void>(`${AUTH_PREFIX}/reset-password`, payload),

  refreshToken: (payload: RefreshTokenRequest) =>
    apiClient.post<RefreshTokenResponse>(`${AUTH_PREFIX}/refresh`, payload),

  logout: (token: string) =>
    apiClient.post<void>(`${AUTH_PREFIX}/logout`, {}, { token }),
};
