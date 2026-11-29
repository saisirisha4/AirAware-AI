import { API_ENDPOINTS } from "../config/api";
import type { HealthResponse } from "../types/airaware";

function isHealthResponse(payload: unknown): payload is HealthResponse {
  if (typeof payload !== "object" || payload === null) {
    return false;
  }

  const candidate = payload as Record<string, unknown>;
  return (
    candidate.status === "ok" &&
    typeof candidate.service === "string" &&
    typeof candidate.version === "string" &&
    typeof candidate.environment === "string" &&
    typeof candidate.timestamp === "string"
  );
}

export async function fetchBackendHealth(signal?: AbortSignal): Promise<HealthResponse> {
  let response: Response;

  try {
    response = await fetch(API_ENDPOINTS.health, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new Error(
      `Could not reach the FastAPI server at ${API_ENDPOINTS.health}. Verify the backend is running.`,
    );
  }

  if (!response.ok) {
    throw new Error(
      `Backend returned HTTP ${response.status} (${response.statusText || "Unexpected error"}).`,
    );
  }

  const data: unknown = await response.json();
  if (!isHealthResponse(data)) {
    throw new Error("Backend health response did not match the expected JSON format.");
  }

  return data;
}
