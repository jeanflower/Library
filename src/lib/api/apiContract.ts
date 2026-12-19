// Every API route responds with one of these two envelopes, so the client
// can unwrap any response the same way.

export const API_ERROR_CODES = {
  BAD_REQUEST: "BAD_REQUEST",
  UNAUTHENTICATED: "UNAUTHENTICATED",
  FORBIDDEN: "FORBIDDEN",
  NOT_FOUND: "NOT_FOUND",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ApiErrorCode = (typeof API_ERROR_CODES)[keyof typeof API_ERROR_CODES];

export interface ApiSuccess<T> {
  ok: true;
  result: T;
}

export interface ApiFailure {
  ok: false;
  error: { code: ApiErrorCode; message: string };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export function apiSuccess<T>(result: T): ApiSuccess<T> {
  return { ok: true, result };
}

export function apiFailure(code: ApiErrorCode, message: string): ApiFailure {
  return { ok: false, error: { code, message } };
}

export const HTTP_STATUS_FOR_CODE: Record<ApiErrorCode, number> = {
  BAD_REQUEST: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
};
