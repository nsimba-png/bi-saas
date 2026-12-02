const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000').replace(/\/$/, '');

export interface HealthResponse {
  status: string;
  app: string;
  version: string;
  environment: string;
}

export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(`${API_URL}/health`, { signal });
  if (!response.ok) {
    throw new Error(`Backend health check failed (${response.status})`);
  }
  return response.json() as Promise<HealthResponse>;
}
