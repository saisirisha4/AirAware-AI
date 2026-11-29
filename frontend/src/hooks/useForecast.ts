
import { useEffect, useState } from "react";
import { fetchForecast } from "../services/forecastService";
import type { ForecastData } from "../services/forecastService";

export function useForecast(latitude: number, longitude: number) {
  const [data, setData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadForecast() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchForecast(latitude, longitude);
        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Unable to load forecast.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadForecast();

    return () => controller.abort();
  }, [latitude, longitude]);

  return { data, loading, error };
}
