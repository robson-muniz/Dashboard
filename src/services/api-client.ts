// ─────────────────────────────────────────────────────────────────────────────
// Mock API Client — simulates real HTTP with configurable latency + errors
// ─────────────────────────────────────────────────────────────────────────────

const BASE_DELAY_MS = 400;
const MAX_EXTRA_DELAY_MS = 300;
const ERROR_RATE = 0; // 0 = no random errors; 0.05 = 5% chance

function simulateDelay(): Promise<void> {
  const delay = BASE_DELAY_MS + Math.random() * MAX_EXTRA_DELAY_MS;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

function maybeThrow(endpoint: string): void {
  if (Math.random() < ERROR_RATE) {
    throw new ApiClientError(
      `Simulated network error on ${endpoint}`,
      "NETWORK_ERROR",
      500,
    );
  }
}

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export async function apiGet<T>(endpoint: string): Promise<T> {
  await simulateDelay();
  maybeThrow(endpoint);
  return {} as T; // Actual data returned by service layer
}

export async function apiPost<TBody, TResponse>(
  endpoint: string,
  _body: TBody,
): Promise<TResponse> {
  await simulateDelay();
  maybeThrow(endpoint);
  return {} as TResponse;
}

export async function apiPatch<TBody, TResponse>(
  endpoint: string,
  _body: TBody,
): Promise<TResponse> {
  await simulateDelay();
  maybeThrow(endpoint);
  return {} as TResponse;
}

export async function apiDelete(endpoint: string): Promise<void> {
  await simulateDelay();
  maybeThrow(endpoint);
}
