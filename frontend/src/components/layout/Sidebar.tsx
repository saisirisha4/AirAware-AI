import { Leaf, X } from "lucide-react";
import { NAVIGATION_ITEMS } from "../../config/navigation";
import type { BackendConnectionStatus, NavSectionId } from "../../types/airaware";

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  backendStatus: BackendConnectionStatus;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const STATUS_DOT_STYLES: Record<BackendConnectionStatus, string> = {
  loading: "bg-amber-400 animate-pulse",
  connected: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]",
  error: "bg-rose-400",
};

const STATUS_LABELS: Record<BackendConnectionStatus, string> = {
  loading: "Checking backend...",
  connected: "FastAPI connected",
  error: "Backend unreachable",
};

export function Sidebar({
  activeSection,
  onSelectSection,
  backendStatus,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  function handleNavClick(sectionId: NavSectionId) {
    onSelectSection(sectionId);
    onCloseMobile();
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#081610] border-r border-emerald-900/60">
      <div className="flex items-center justify-between px-5 py-5 border-b border-emerald-900/50">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-emerald-50">
              AirAware AI
            </p>
            <p className="text-xs text-emerald-400/80">
              Urban Air Quality Challenge
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-emerald-300/80 hover:bg-emerald-900/40 hover:text-emerald-100 lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary Navigation">
        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-emerald-400/60">
          Modules
        </p>
        <ul className="space-y-1">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-200 border border-emerald-500/35 shadow-sm"
                      : "text-emerald-100/75 border border-transparent hover:bg-emerald-900/35 hover:text-emerald-50"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-emerald-400"
                        : "text-emerald-400/65 group-hover:text-emerald-300"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-emerald-900/50">
        <div className="rounded-xl bg-[#0c2017] border border-emerald-900/60 px-3.5 py-3">
          <p className="text-[11px] uppercase tracking-wider text-emerald-400/65 font-medium">
            System Health
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${STATUS_DOT_STYLES[backendStatus]}`}
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-emerald-100">
              {STATUS_LABELS[backendStatus]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
