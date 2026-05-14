const API_BASE_URL =
  import.meta.env.VITE_BACKEND_URL ||
  'http://localhost:5000';

export interface ApiResponse<T = unknown> {
  success?: boolean;
  message?: string;
  token?: string;
  data?: T;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;

    const token = localStorage.getItem('gunita_token');

    // Prevent overriding FormData content type
    const headers: HeadersInit = {
      ...options.headers,
    };

    // Only set JSON content type if NOT FormData
    if (!(options.body instanceof FormData)) {
      (headers as any)['Content-Type'] = 'application/json';
    }

    // Attach JWT token
    if (token) {
      (headers as any)['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      // Handle empty responses safely
      const text = await response.text();

      const data = text ? JSON.parse(text) : {};

      // Auto logout on unauthorized
      if (response.status === 401) {
        localStorage.removeItem('gunita_token');
        localStorage.removeItem('gunita_user');

        window.location.href = '/login';

        throw new ApiError(
          'Session expired. Please login again.',
          401
        );
      }

      // Handle other errors
      if (!response.ok) {
        throw new ApiError(
          data.message || 'Request failed',
          response.status
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError(
        'Something went wrong',
        500
      );
    }
  }

  async get<T>(
    endpoint: string
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
    });
  }

  async post<T>(
    endpoint: string,
    body?: unknown
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',

      body:
        body instanceof FormData
          ? body
          : JSON.stringify(body),
    });
  }

  async put<T>(
    endpoint: string,
    body?: unknown
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',

      body:
        body instanceof FormData
          ? body
          : JSON.stringify(body),
    });
  }

  async patch<T>(
    endpoint: string,
    body?: unknown
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',

      body:
        body instanceof FormData
          ? body
          : JSON.stringify(body),
    });
  }

  async delete<T>(
    endpoint: string
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
    });
  }
}

export const api = new ApiClient(API_BASE_URL);
