import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const EXPECTED_NAV_LABELS = [
  "Dashboard",
  "Outdoor Activity Advisor",
  "Indoor Air Quality Coach",
  "Sustainable Daily Planner",
  "AI Assistant",
  "Household Profile",
  "Pollution History",
];

describe("AirAware AI Foundation Dashboard", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows loading state first and then displays connected backend health details", async () => {
    const mockHealth = {
      status: "ok",
      service: "AirAware AI Backend",
      version: "0.1.0",
      environment: "development",
      timestamp: "2026-11-27T18:10:00+00:00",
    };

    let resolveFetch!: (value: Response) => void;
    const pendingPromise = new Promise<Response>((resolve) => {
      resolveFetch = resolve;
    });

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockReturnValue(pendingPromise);

    render(<App />);

    expect(screen.getByText("Connecting to FastAPI Backend")).toBeInTheDocument();
    expect(screen.getByText("API: Checking...")).toBeInTheDocument();

    resolveFetch(
      new Response(JSON.stringify(mockHealth), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    await waitFor(() => {
      expect(screen.getByText("Backend Connection Active")).toBeInTheDocument();
    });

    expect(screen.getByText("AirAware AI Backend")).toBeInTheDocument();
    expect(screen.getByText("API: Online")).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls[0]?.[0]).toBe("http://localhost:8000/health");
  });

  it("shows an error state when the backend is unreachable and recovers on retry", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            status: "ok",
            service: "AirAware AI Backend",
            version: "0.1.0",
            environment: "development",
            timestamp: "2026-11-27T18:12:00+00:00",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        ),
      );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Backend Health Check Failed")).toBeInTheDocument();
    });
    expect(screen.getByText("API: Offline")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /retry connection/i }));

    await waitFor(() => {
      expect(screen.getByText("Backend Connection Active")).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it("renders all 7 required navigation items and switches views cleanly", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          status: "ok",
          service: "AirAware AI Backend",
          version: "0.1.0",
          environment: "development",
          timestamp: "2026-11-27T18:15:00+00:00",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Backend Connection Active")).toBeInTheDocument();
    });

    for (const label of EXPECTED_NAV_LABELS) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole("button", { name: "Outdoor Activity Advisor" }));
    expect(
      screen.getByRole("heading", { level: 2, name: "Outdoor Activity Advisor" }),
    ).toBeInTheDocument();
    expect(screen.getByText("No live AQI or AI data loaded yet")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Pollution History" }));
    expect(
      screen.getByRole("heading", { level: 2, name: "Pollution History" }),
    ).toBeInTheDocument();
  });
});
