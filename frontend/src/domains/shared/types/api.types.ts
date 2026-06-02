// ─── Envelope padrão de erro da API (docs/API.md) ────────────
export interface ApiError {
  error: string;
  message: string;
  trace_id: string;
}

// ─── Wrapper de resposta paginada ──────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// ─── Resposta genérica de sucesso ──────────────────────────────
export interface SuccessResponse<T = unknown> {
  data: T;
  message?: string;
}

// ─── Parâmetros de paginação ───────────────────────────────────
export interface PaginationParams {
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

// ─── Erro tipado em nível de cliente ──────────────────────────
export class AppApiError extends Error {
  public readonly error: string;
  public readonly trace_id: string;
  public readonly status: number;

  constructor(payload: ApiError, status: number) {
    super(payload.message);
    this.name = 'AppApiError';
    this.error = payload.error;
    this.trace_id = payload.trace_id;
    this.status = status;
  }
}
