/**
 * Unit tests for useApiQuery and useApiMutation hooks.
 * Uses MSW (Mock Service Worker) to intercept Axios requests.
 */

import { describe, it, expect, vi, beforeAll, afterAll, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { useApiQuery, useApiMutation } from "@/hooks/useApi";
import React from "react";

// ── MSW server setup ─────────────────────────────────────────────
const server = setupServer(
  http.get("http://localhost:3000/api/gigs", () => {
    return HttpResponse.json({
      data: [{ id: "1", title: "Logo Design", priceBasic: 1500 }],
      pagination: { page: 1, total: 1, totalPages: 1 },
    });
  }),

  http.post("http://localhost:3000/api/gigs", () => {
    return HttpResponse.json(
      { data: { id: "2", title: "New Gig" } },
      { status: 201 }
    );
  }),

  http.get("http://localhost:3000/api/error", () => {
    return HttpResponse.json({ error: "Not Found" }, { status: 404 });
  })
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterAll(() => server.close());
afterEach(() => server.resetHandlers());

// ── Test wrapper ─────────────────────────────────────────────────
function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
}

// ── Tests ────────────────────────────────────────────────────────
describe("useApiQuery", () => {
  it("fetches data successfully", async () => {
    const { result } = renderHook(
      () => useApiQuery("/api/gigs"),
      { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toMatchObject({
      data: [{ title: "Logo Design" }],
    });
  });

  it("exposes error on failed request", async () => {
    const { result } = renderHook(
      () => useApiQuery("/api/error"),
      { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.error?.statusCode).toBe(404);
  });

  it("starts in loading state", () => {
    const { result } = renderHook(
      () => useApiQuery("/api/gigs"),
      { wrapper: createWrapper() }
    );
    expect(result.current.isLoading).toBe(true);
  });
});

describe("useApiMutation", () => {
  it("posts data and returns created resource", async () => {
    const { result } = renderHook(
      () => useApiMutation("/api/gigs", "POST"),
      { wrapper: createWrapper() }
    );

    result.current.mutate({ title: "New Gig", priceBasic: 2000 });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toMatchObject({ data: { title: "New Gig" } });
  });
});
