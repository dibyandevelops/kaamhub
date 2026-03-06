/**
 * src/hooks/useApi.ts
 * Generic, type-safe data-fetching hook built on TanStack Query + Axios.
 *
 * Provides:
 *   useApiQuery  — GET requests with caching, refetch, background updates
 *   useApiMutation — POST/PUT/PATCH/DELETE with optimistic updates support
 *   useApi       — Convenience wrapper that exposes both
 *
 * Usage:
 *   const { data, isLoading, error } = useApiQuery<Gig[]>("/api/gigs");
 *
 *   const { mutate, isPending } = useApiMutation<NewGig, Gig>("/api/gigs", "POST");
 *   mutate({ title: "My Gig", ... });
 */

"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
  UseMutationOptions,
  QueryKey,
} from "@tanstack/react-query";
import { AxiosRequestConfig } from "axios";
import { apiClient, ApiError } from "@/lib/axios";

// ── Types ────────────────────────────────────────────────────────

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface UseApiQueryOptions<TData>
  extends Omit<UseQueryOptions<TData, ApiError>, "queryKey" | "queryFn"> {
  /** Additional Axios config (headers, params, etc.) */
  axiosConfig?: AxiosRequestConfig;
}

export interface UseApiMutationOptions<TBody, TData>
  extends Omit<UseMutationOptions<TData, ApiError, TBody>, "mutationFn"> {
  /** Query keys to invalidate after a successful mutation */
  invalidateKeys?: QueryKey[];
  /** Additional Axios config */
  axiosConfig?: AxiosRequestConfig;
}

// ── useApiQuery ──────────────────────────────────────────────────

/**
 * Typed GET hook. Caches by URL + params.
 *
 * @example
 * const { data: gigs } = useApiQuery<Gig[]>("/api/gigs", {
 *   axiosConfig: { params: { category: "design" } },
 *   staleTime: 30_000,
 * });
 */
export function useApiQuery<TData = unknown>(
  url: string,
  options?: UseApiQueryOptions<TData>
) {
  const { axiosConfig, ...queryOptions } = options ?? {};

  return useQuery<TData, ApiError>({
    queryKey: [url, axiosConfig?.params],
    queryFn: async () => {
      const response = await apiClient.get<TData>(url, axiosConfig);
      return response.data;
    },
    ...queryOptions,
  });
}

// ── useApiMutation ───────────────────────────────────────────────

/**
 * Typed mutation hook for POST / PUT / PATCH / DELETE.
 * Automatically invalidates query keys on success.
 *
 * @example
 * const { mutate, isPending } = useApiMutation<CreateGigDto, Gig>(
 *   "/api/gigs",
 *   "POST",
 *   { invalidateKeys: [["/api/gigs"]] }
 * );
 */
export function useApiMutation<TBody = unknown, TData = unknown>(
  url: string,
  method: Exclude<HttpMethod, "GET"> = "POST",
  options?: UseApiMutationOptions<TBody, TData>
) {
  const queryClient = useQueryClient();
  const { invalidateKeys, axiosConfig, ...mutationOptions } = options ?? {};

  return useMutation<TData, ApiError, TBody>({
    mutationFn: async (body: TBody) => {
      const response = await apiClient.request<TData>({
        url,
        method,
        data: body,
        ...axiosConfig,
      });
      return response.data;
    },
    onSuccess: async (data, variables, context) => {
      // Invalidate specified query keys so UI refetches fresh data
      if (invalidateKeys?.length) {
        await Promise.all(
          invalidateKeys.map((key) =>
            queryClient.invalidateQueries({ queryKey: key })
          )
        );
      }
      // mutationOptions.onSuccess?.(data, variables, () => {}, context);
    },
    ...mutationOptions,
  });
}

// ── useApi ── convenience wrapper ────────────────────────────────

/**
 * Combined hook for components that need both query and mutation
 * against the same resource.
 *
 * @example
 * const { query, create } = useApi<Gig[], CreateGigDto, Gig>("/api/gigs");
 * const gigs = query.data;
 * create.mutate({ title: "My new gig" });
 */
export function useApi<
  TQueryData = unknown,
  TMutationBody = unknown,
  TMutationData = unknown
>(
  url: string,
  queryOptions?: UseApiQueryOptions<TQueryData>,
  mutationOptions?: UseApiMutationOptions<TMutationBody, TMutationData>
) {
  const query = useApiQuery<TQueryData>(url, queryOptions);
  const create = useApiMutation<TMutationBody, TMutationData>(
    url,
    "POST",
    mutationOptions
  );

  return { query, create };
}
