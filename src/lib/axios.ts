/**
 * src/lib/axios.ts
 * Configured Axios instance for KaamHub API calls.
 *
 * Features:
 *  - Base URL auto-set from NEXT_PUBLIC_APP_URL
 *  - JSON content-type defaults
 *  - Request/response interceptors for auth tokens & error normalization
 *  - Typed ApiError class for consistent error handling in hooks
 */

import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// ── Typed API error ──────────────────────────────────────────────
export interface ApiErrorData {
  error: string;
  message?: string;
  retryAfter?: number; // present on 429 responses
  statusCode?: number;
}

export class ApiError extends Error {
  public statusCode: number;
  public data: ApiErrorData;

  constructor(statusCode: number, data: ApiErrorData) {
    super(data.message ?? data.error ?? "An unexpected error occurred");
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.data = data;
  }

  get isRateLimited() {
    return this.statusCode === 429;
  }

  get isUnauthorized() {
    return this.statusCode === 401;
  }

  get isForbidden() {
    return this.statusCode === 403;
  }

  get isNotFound() {
    return this.statusCode === 404;
  }
}

// ── Axios instance ───────────────────────────────────────────────
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15_000, // 15s timeout
});

// ── Request interceptor — attach auth token ──────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // If using a client-side auth token (e.g., from sessionStorage or a cookie),
    // attach it here. Example for a JWT stored in memory:
    //
    // const token = authStore.getToken();
    // if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — normalize errors ──────────────────────
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<ApiErrorData>) => {
    if (error.response) {
      const { status, data } = error.response;

      // Normalize into our ApiError class
      throw new ApiError(status, {
        error: data?.error ?? "Request failed",
        message: data?.message,
        retryAfter: data?.retryAfter,
        statusCode: status,
      });
    }

    // Network error / timeout
    if (error.request) {
      throw new ApiError(0, {
        error: "Network Error",
        message:
          "Could not reach the server. Please check your internet connection.",
      });
    }

    // Unexpected error
    throw new ApiError(0, {
      error: "Unknown Error",
      message: error.message,
    });
  }
);
