import { useState } from 'react';

import {
  loginApi,
  registerApi,
  User,
  RegisterPayload,
} from '@/api/authApi';

import { ApiError } from '@/api/client';

interface LoginResult {
  success: boolean;
  user?: User;
  error?: string;
}

export function useAuth() {
  const [loading, setLoading] = useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const login = async (
    email: string,
    password: string
  ): Promise<LoginResult> => {
    setLoading(true);

    setError(null);

    try {
      const response = await loginApi({
        email,
        password,
      });

      if (response.token) {
        localStorage.setItem(
          'gunita_token',
          response.token
        );

        if (response.data?.user) {
          localStorage.setItem(
            'gunita_user',
            JSON.stringify(response.data.user)
          );
        }

        return {
          success: true,
          user: response.data?.user,
        };
      }

      return {
        success: false,
        error:
          response.message || 'Login failed',
      };
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : 'Login failed';

      setError(errorMessage);

      return {
        success: false,
        error: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    userData: RegisterPayload
  ): Promise<LoginResult> => {
    setLoading(true);

    setError(null);

    try {
      const response =
        await registerApi(userData);

      if (response.token) {
        localStorage.setItem(
          'gunita_token',
          response.token
        );

        if (response.data?.user) {
          localStorage.setItem(
            'gunita_user',
            JSON.stringify(response.data.user)
          );
        }

        return {
          success: true,
          user: response.data?.user,
        };
      }

      return {
        success: false,
        error:
          response.message ||
          'Registration failed',
      };
    } catch (err) {
      const errorMessage =
        err instanceof ApiError
          ? err.message
          : 'Registration failed';

      setError(errorMessage);

      return {
        success: false,
        error: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('gunita_token');

    localStorage.removeItem('gunita_user');
  };

  const getUser = (): User | null => {
    const userStr =
      localStorage.getItem('gunita_user');

    return userStr
      ? JSON.parse(userStr)
      : null;
  };

  const isAuthenticated = (): boolean => {
    return !!localStorage.getItem(
      'gunita_token'
    );
  };

  return {
    login,
    register,
    logout,
    getUser,
    isAuthenticated,
    loading,
    error,
  };
}