
import { ArrowRight, PlugZap, ShieldCheck } from "lucide-react";
import { NAVIGATION_ITEMS, PLANNED_INTEGRATIONS } from "../config/navigation";
import type {
  AirQualityResponse,
  BackendConnectionStatus,
  HealthResponse,
  NavSectionId,
} from "../types/airaware";
import { BackendStatusCard } from "../components/status/BackendStatusCard";

interface DashboardPageProps {
  backendStatus: BackendConnectionStatus;
  healthData: HealthResponse | null;
  errorMessage: string | null;
  lastCheckedAt: string | null;
  onRetryHealth: () => void;
  onNavigate: (section: NavSectionId) => void;
  airQualityData: AirQualityResponse | null;
  airQualityLoading: boolean;
  airQualityError: string | null;
  onRetryAirQuality: () => void;
}

export function DashboardPage({
  backendStatus,
  healthData,
  errorMessage,
  lastCheckedAt,
  onRetryHealth,
  onNavigate,
  airQualityData,
  airQualityLoading,
  airQualityError,
  onRetryAirQuality,
}: DashboardPageProps) {
  const featureModules = NAVIGATION_ITEMS.filter(
    (item) => item.id !== "dashboard",
  );

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-emerald-800/60 bg-gradient-to-br from-[#0e291d] via-[#0a1d15] to-[#07140e] p-6 shadow-lg sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            AirAware AI Dashboard
          </div>
          <h2 className="text-2xl font-bold text-emerald-50 sm:text-3xl">
            Welcome to AirAware AI
          </h2>
          <p className="text-sm leading-relaxed text-emerald-200/80">
            Understand air pollution, protect your household, and make
            healthier daily decisions using real environmental data.
          </p>
        </div>
      </section>

      <BackendStatusCard
        status={backendStatus}
        data={healthData}
        errorMessage={errorMessage}
        lastCheckedAt={lastCheckedAt}
        onRetry={onRetryHealth}
      />

      <section className="space-y-4 rounded-2xl border border-emerald-900/60 bg-[#0b1c14] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-emerald-50">
              Live CPCB Station Readings
            </h3>
            <p className="text-xs text-emerald-300/70">
              Andhra Pradesh · Official CPCB pollutant data
            </p>
          </div>

          <button
            onClick={onRetryAirQuality}
            className="rounded-lg border border-emerald-700 px-3 py-2 text-xs text-emerald-300"
          >
            Refresh
          </button>
        </div>

        {airQualityLoading && (
          <p className="text-sm text-emerald-300">
            Loading CPCB data...
          </p>
        )}

        {airQualityError && (
          <p className="text-sm text-red-400">{airQualityError}</p>
        )}

        {airQualityData && (
          <>
            <p className="text-xs text-emerald-300">
              Total records: {airQualityData.total_records}
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {airQualityData.records.map((record, index) => (
                <div
                  key={`${record.station}-${record.pollutant_id}-${index}`}
                  className="rounded-xl border border-emerald-900 bg-[#08150f] p-4"
                >
                  <h4 className="font-semibold text-emerald-50">
                    {record.station || record.city || "CPCB Station"}
                  </h4>

                  <p className="mt-1 text-xs text-emerald-300">
                    {record.city} · {record.pollutant_id}
                  </p>

                  <p className="mt-3 text-2xl font-bold text-emerald-300">
                    {record.avg_value ?? "N/A"}
                  </p>

                  <p className="text-xs text-emerald-400/70">
                    Average pollutant reading
                  </p>

                  <p className="mt-2 text-xs text-emerald-500/70">
                    Updated: {record.last_update || "Not available"}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-emerald-400/70">
              Source: {airQualityData.source}. These are pollutant readings,
              not an AQI score.
            </p>
          </>
        )}

        {!airQualityLoading && !airQualityError && !airQualityData && (
          <p className="text-sm text-emerald-300">
            No CPCB data available yet.
          </p>
        )}
      </section>

      <section aria-labelledby="integrations-heading" className="space-y-3">
        <div>
          <h3 id="integrations-heading" className="text-base font-semibold text-emerald-50">
            Upcoming Data & AI Integrations
          </h3>
          <p className="text-xs text-emerald-300/70">
            More integrations will be connected in upcoming steps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLANNED_INTEGRATIONS.map((integration) => (
            <div
              key={integration.name}
              className="flex flex-col justify-between rounded-2xl border border-emerald-900/60 bg-[#0b1c14] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400/75">
                    {integration.category}
                  </span>
                  <PlugZap className="h-4 w-4 text-emerald-500/60" />
                </div>
                <h4 className="mt-2 text-sm font-semibold text-emerald-50">
                  {integration.name}
                </h4>
                <p className="mt-1 text-xs text-emerald-200/70">
                  {integration.purpose}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-emerald-900/50 pt-3">
                <span className="text-lg font-semibold text-emerald-500/70">--</span>
                <span className="rounded-full border border-emerald-800/70 bg-[#08150f] px-2.5 py-0.5 text-[11px] text-emerald-300/80">
                  {integration.statusLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="modules-heading" className="space-y-3">
        <div>
          <h3 id="modules-heading" className="text-base font-semibold text-emerald-50">
            Workspace Modules
          </h3>
          <p className="text-xs text-emerald-300/70">
            Explore the AirAware AI modules below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featureModules.map((module) => {
            const Icon = module.icon;

            return (
              <button
                key={module.id}
                type="button"
                onClick={() => onNavigate(module.id)}
                className="group flex flex-col justify-between rounded-2xl border border-emerald-900/60 bg-[#0b1c14] p-5 text-left transition hover:border-emerald-500/45 hover:bg-[#0e2319]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-emerald-500/50" />
                  </div>

                  <h4 className="mt-4 text-sm font-semibold text-emerald-50">
                    {module.label}
                  </h4>

                  <p className="mt-1.5 text-xs text-emerald-200/75">
                    {module.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {module.plannedIntegrations.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-emerald-900/70 bg-[#08150f] px-2 py-0.5 text-[11px] text-emerald-300/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
