import { Menu, RefreshCw } from "lucide-react";
import type { BackendConnectionStatus, NavItem } from "../../types/airaware";

interface HeaderProps {
  currentNavItem: NavItem;
  backendStatus: BackendConnectionStatus;
  onOpenMobileMenu: () => void;
  onRetryHealth: () => void;
}

const BADGE_CLASSES: Record<BackendConnectionStatus, string> = {
  loading: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  connected: "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
  error: "border-rose-500/40 bg-rose-500/15 text-rose-200",
};

const BADGE_TEXT: Record<BackendConnectionStatus, string> = {
  loading: "API: Checking...",
  connected: "API: Online",
  error: "API: Offline",
};

export function Header({
  currentNavItem,
  backendStatus,
  onOpenMobileMenu,
  onRetryHealth,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-emerald-900/50 bg-[#06110c]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex items-center justify-center rounded-xl border border-emerald-800/70 bg-[#0b1c14] p-2 text-emerald-200 hover:bg-emerald-900/40 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold text-emerald-50 sm:text-xl">
              {currentNavItem.label}
            </h1>
            <p className="hidden truncate text-xs text-emerald-300/70 sm:block">
              {currentNavItem.description}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${BADGE_CLASSES[backendStatus]}`}
          >
            {BADGE_TEXT[backendStatus]}
          </span>

          <button
            type="button"
            onClick={onRetryHealth}
            disabled={backendStatus === "loading"}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-800/70 bg-[#0c2017] px-3 py-1.5 text-xs font-medium text-emerald-200 transition hover:border-emerald-500/50 hover:bg-emerald-900/40 disabled:cursor-not-allowed disabled:opacity-55"
            aria-label="Refresh backend health check"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${backendStatus === "loading" ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Check Health</span>
          </button>
        </div>
      </div>
    </header>
  );
}
