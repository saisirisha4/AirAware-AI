import { useAirQuality } from "./hooks/useAirQuality";
import { useState } from "react";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { NAVIGATION_ITEMS } from "./config/navigation";
import { useBackendHealth } from "./hooks/useBackendHealth";
import { DashboardPage } from "./pages/DashboardPage";
import { ModulePlaceholderPage } from "./pages/ModulePlaceholderPage";
import type { NavSectionId } from "./types/airaware";

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { status, data, errorMessage, lastCheckedAt, retry } = useBackendHealth();
  const airQuality = useAirQuality();
  const currentNavItem =
    NAVIGATION_ITEMS.find((item) => item.id === activeSection) ?? NAVIGATION_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#06110c] text-emerald-50 flex">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        backendStatus={status}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          currentNavItem={currentNavItem}
          backendStatus={status}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onRetryHealth={retry}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeSection === "dashboard" ? (
            <DashboardPage
              airQualityData={airQuality.data}
              airQualityLoading={airQuality.loading}
              airQualityError={airQuality.error}
              onRetryAirQuality={airQuality.retry}
              backendStatus={status}
              healthData={data}
              errorMessage={errorMessage}
              lastCheckedAt={lastCheckedAt}
              onRetryHealth={retry}
              onNavigate={setActiveSection}
            />
          ) : (
            <ModulePlaceholderPage
              module={currentNavItem}
              onBackToDashboard={setActiveSection}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
