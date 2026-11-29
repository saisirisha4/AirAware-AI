
import { API_ENDPOINTS } from "../config/api";
import type { AirQualityResponse } from "../types/airaware";

export async function fetchAirQuality(
  signal?: AbortSignal,
): Promise<AirQualityResponse> {
  const response = await fetch(
    `${API_ENDPOINTS.airQuality}?state=${encodeURIComponent("Andhra Pradesh")}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`CPCB API request failed: HTTP ${response.status}`);
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !Array.isArray((data as Record<string, unknown>).records)
  ) {
    throw new Error("CPCB response has an unexpected format.");
  }

  return data as AirQualityResponse;
}
