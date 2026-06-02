import { AppApiError, type ApiError } from '@/domains/shared/types/api.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api/v1';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
  token?: string;
}

async function request<TResponse, TBody = unknown>(
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  const { method = 'GET', body, headers = {}, token } = options;

  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (token) {
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    let errorPayload: ApiError;
    try {
      errorPayload = await response.json();
    } catch {
      errorPayload = {
        error: 'UNKNOWN_ERROR',
        message: 'Ocorreu um erro inesperado. Tente novamente.',
        trace_id: '',
      };
    }
    throw new AppApiError(errorPayload, response.status);
  }

  // 204 No Content
  if (response.status === 204) {
    return undefined as TResponse;
  }

  return response.json() as Promise<TResponse>;
}

export const apiClient = {
  get: <TResponse>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<TResponse>(path, { ...options, method: 'GET' }),

  post: <TResponse, TBody = unknown>(path: string, body: TBody, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<TResponse, TBody>(path, { ...options, method: 'POST', body }),

  put: <TResponse, TBody = unknown>(path: string, body: TBody, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<TResponse, TBody>(path, { ...options, method: 'PUT', body }),

  patch: <TResponse, TBody = unknown>(path: string, body: TBody, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<TResponse, TBody>(path, { ...options, method: 'PATCH', body }),

  delete: <TResponse>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    request<TResponse>(path, { ...options, method: 'DELETE' }),
};
