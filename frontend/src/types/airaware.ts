import type { LucideIcon } from "lucide-react";

export type NavSectionId =
  | "dashboard"
  | "outdoor-activity-advisor"
  | "indoor-air-quality-coach"
  | "sustainable-daily-planner"
  | "ai-assistant"
  | "household-profile"
  | "pollution-history";

export interface NavItem {
  id: NavSectionId;
  label: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  plannedIntegrations: string[];
}

export interface HealthResponse {
  status: "ok";
  service: string;
  version: string;
  environment: string;
  timestamp: string;
}

export type BackendConnectionStatus = "loading" | "connected" | "error";

export interface PlannedIntegration {
  name: string;
  category: string;
  purpose: string;
  statusLabel: string;
}

export interface CPCBStationRecord {
  station?: string;
  city?: string;
  pollutant_id?: string;
  min_value?: string | number;
  max_value?: string | number;
  avg_value?: string | number;
  last_update?: string;
  latitude?: string;
  longitude?: string;
}

export interface AirQualityResponse {
  source: string;
  state: string;
  city: string | null;
  total_records: number;
  records: CPCBStationRecord[];
  note: string;
}

