import { api } from './client';

export interface User {
  id?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  email?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  password: string;
}

export const loginApi = (
  payload: LoginPayload
) => {
  return api.post<AuthResponse>(
    '/api/auth/login',
    payload
  );
};

export const registerApi = (
  payload: RegisterPayload
) => {
  return api.post<AuthResponse>(
    '/api/auth/register',
    payload
  );
};