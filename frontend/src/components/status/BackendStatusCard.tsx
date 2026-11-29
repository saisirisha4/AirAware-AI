import { AlertTriangle, CheckCircle2, Loader2, RefreshCw, Server } from "lucide-react";
import { API_ENDPOINTS } from "../../config/api";
import type { BackendConnectionStatus, HealthResponse } from "../../types/airaware";

interface BackendStatusCardProps {
  status: BackendConnectionStatus;
  data: HealthResponse | null;
  errorMessage: string | null;
  lastCheckedAt: string | null;
  onRetry: () => void;
}

export function BackendStatusCard({
  status,
  data,
  errorMessage,
  lastCheckedAt,
  onRetry,
}: BackendStatusCardProps) {
  if (status === "loading") {
    return (
      <section
        aria-live="polite"
        aria-busy="true"
        className="rounded-2xl border border-emerald-800/60 bg-[#0b1c14] p-6 shadow-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300">
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-emerald-50">
                Connecting to FastAPI Backend
              </h2>
              <p className="text-sm text-emerald-300/75">
                Sending <code className="text-emerald-200">GET {API_ENDPOINTS.health}</code>...
              </p>
            </div>
          </div>
          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
            Loading
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="h-16 animate-pulse rounded-xl bg-emerald-950/70 border border-emerald-900/50" />
          <div className="h-16 animate-pulse rounded-xl bg-emerald-950/70 border border-emerald-900/50" />
          <div className="h-16 animate-pulse rounded-xl bg-emerald-950/70 border border-emerald-900/50" />
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section
        role="alert"
        className="rounded-2xl border border-rose-500/40 bg-[#1a1012] p-6 shadow-lg"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-rose-100">
                Backend Health Check Failed
              </h2>
              <p className="mt-1 text-sm text-rose-200/85">
                {errorMessage || "Unable to connect to the FastAPI backend."}
              </p>
              <p className="mt-2 text-xs text-rose-200/70">
                Tip: Start the backend with{" "}
                <code className="rounded bg-black/40 px-1.5 py-0.5 text-rose-100">
                  uvicorn app.main:app --reload
                </code>{" "}
                inside the <code className="text-rose-100">backend</code> folder.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/20 px-4 py-2 text-sm font-medium text-rose-100 transition hover:bg-rose-500/30"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Retry Connection
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-emerald-500/35 bg-[#0b1c14] p-6 shadow-lg">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold text-emerald-50">
                Backend Connection Active
              </h2>
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                Connected
              </span>
            </div>
            <p className="mt-0.5 text-sm text-emerald-300/75">
              Verified live response from{" "}
              <code className="text-emerald-200">GET {API_ENDPOINTS.health}</code>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-700/60 bg-emerald-950/60 px-3.5 py-2 text-xs font-medium text-emerald-200 transition hover:border-emerald-500/50 hover:bg-emerald-900/50"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh Health Check
        </button>
      </div>

      {data && (
        <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-emerald-900/60 bg-[#08150f] p-3.5">
            <dt className="text-xs text-emerald-400/70">Service</dt>
            <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-emerald-100">
              <Server className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              {data.service}
            </dd>
          </div>

          <div className="rounded-xl border border-emerald-900/60 bg-[#08150f] p-3.5">
            <dt className="text-xs text-emerald-400/70">Health Status</dt>
            <dd className="mt-1 text-sm font-semibold uppercase tracking-wide text-emerald-300">
              {data.status}
            </dd>
          </div>

          <div className="rounded-xl border border-emerald-900/60 bg-[#08150f] p-3.5">
            <dt className="text-xs text-emerald-400/70">Environment / Version</dt>
            <dd className="mt-1 text-sm font-medium text-emerald-100">
              {data.environment} (v{data.version})
            </dd>
          </div>

          <div className="rounded-xl border border-emerald-900/60 bg-[#08150f] p-3.5">
            <dt className="text-xs text-emerald-400/70">Server Timestamp (UTC)</dt>
            <dd className="mt-1 truncate font-mono text-xs text-emerald-200" title={data.timestamp}>
              {data.timestamp}
            </dd>
            {lastCheckedAt && (
              <p className="mt-0.5 text-[11px] text-emerald-400/60">
                Checked locally at {lastCheckedAt}
              </p>
            )}
          </div>
        </dl>
      )}
    </section>
  );
}
