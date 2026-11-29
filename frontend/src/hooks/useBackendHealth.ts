import { useCallback, useEffect, useState } from "react";
import { fetchBackendHealth } from "../services/healthService";
import type { BackendConnectionStatus, HealthResponse } from "../types/airaware";

export interface UseBackendHealthResult {
  status: BackendConnectionStatus;
  data: HealthResponse | null;
  errorMessage: string | null;
  lastCheckedAt: string | null;
  retry: () => void;
}

export function useBackendHealth(): UseBackendHealthResult {
  const [status, setStatus] = useState<BackendConnectionStatus>("loading");
  const [data, setData] = useState<HealthResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      setStatus("loading");
      setErrorMessage(null);

      try {
        const healthData = await fetchBackendHealth(controller.signal);
        if (controller.signal.aborted) {
          return;
        }
        setData(healthData);
        setStatus("connected");
        setLastCheckedAt(new Date().toLocaleTimeString());
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        const message =
          error instanceof Error
            ? error.message
            : "Unknown error while checking backend health.";
        setData(null);
        setErrorMessage(message);
        setStatus("error");
        setLastCheckedAt(new Date().toLocaleTimeString());
      }
    }

    void checkHealth();

    return () => {
      controller.abort();
    };
  }, [attempt]);

  return {
    status,
    data,
    errorMessage,
    lastCheckedAt,
    retry,
  };
}
