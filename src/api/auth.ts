import api from './axios';
import type {
  AuthPayload,
  UserDto,
  LoginInput,
  RegisterInput,
  ChangePasswordInput,
  PasswordResetRequest,
  ResetPasswordRequest,
  FirebaseTokenRequest,
} from '../types';

export const authApi = {
  login: (email: string, password: string, firebaseToken?: string) =>
    api.post<AuthPayload>('api/auth/login', { email, password, firebaseToken } as LoginInput),

  register: (email: string, password: string, accountType: string, status?: string) =>
    api.post<AuthPayload>('api/auth/register', { email, password, accountType, status } as RegisterInput),

  me: () =>
    api.get<UserDto>('api/auth/me'),

  changePassword: (currentPassword: string, newPassword: string) =>
    api.patch<boolean>('api/auth/password', { currentPassword, newPassword } as ChangePasswordInput),

  updateFirebaseToken: (firebaseToken: string) =>
    api.patch<UserDto>('api/auth/firebase-token', { firebaseToken } as FirebaseTokenRequest),

  requestPasswordReset: (email: string) =>
    api.post<boolean>('api/auth/password-reset/request', { email } as PasswordResetRequest),

  confirmPasswordReset: (token: string, newPassword: string) =>
    api.post<boolean>('api/auth/password-reset/confirm', { token, newPassword } as ResetPasswordRequest),
};
