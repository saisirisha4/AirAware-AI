
import { useCallback, useEffect, useState } from "react";
import { fetchAirQuality } from "../services/airQualityService";
import type { AirQualityResponse } from "../types/airaware";

export function useAirQuality() {
  const [data, setData] = useState<AirQualityResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAirQuality = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchAirQuality(signal);
      setData(result);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Could not load CPCB data.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadAirQuality(controller.signal);
    return () => controller.abort();
  }, [loadAirQuality]);

  return { data, loading, error, retry: () => void loadAirQuality() };
}
