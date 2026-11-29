
import {
  CalendarCheck2,
  History,
  Home,
  LayoutDashboard,
  Sparkles,
  Trees,
  Wind,
} from "lucide-react";
import type { NavItem, PlannedIntegration } from "../types/airaware";

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    shortTitle: "Overview",
    description:
      "Central command view showing system connectivity and air quality information.",
    icon: LayoutDashboard,
    plannedIntegrations: [
      "FastAPI Backend (/health)",
      "Open-Meteo Air Quality API",
      "OpenAQ",
    ],
  },
  {
    id: "outdoor-activity-advisor",
    label: "Outdoor Activity Advisor",
    shortTitle: "Outdoor Advisor",
    description:
      "Helps plan outdoor exercise, commuting, and family walks based on hourly air quality forecasts.",
    icon: Trees,
    plannedIntegrations: ["Open-Meteo Air Quality API", "OpenAQ", "Gemini API"],
  },
  {
    id: "indoor-air-quality-coach",
    label: "Indoor Air Quality Coach",
    shortTitle: "Indoor Coach",
    description:
      "Provides practical ventilation, filtration, and indoor air safety guidance for your home.",
    icon: Wind,
    plannedIntegrations: ["Firebase Firestore", "Gemini API", "Open-Meteo Air Quality API"],
  },
  {
    id: "sustainable-daily-planner",
    label: "Sustainable Daily Planner",
    shortTitle: "Daily Planner",
    description:
      "Suggests low-emission daily routines, transit choices, and cleaner urban habits.",
    icon: CalendarCheck2,
    plannedIntegrations: ["Gemini API", "Firebase Firestore", "Open-Meteo Air Quality API"],
  },
  {
    id: "ai-assistant",
    label: "AI Assistant",
    shortTitle: "AI Assistant",
    description:
      "Provides rule-based air quality guidance and explains local conditions in simple language.",
    icon: Sparkles,
    plannedIntegrations: ["Gemini API", "FastAPI Backend", "OpenAQ"],
  },
  {
    id: "household-profile",
    label: "Household Profile",
    shortTitle: "Household",
    description:
      "Planned household preferences and home ventilation profile management.",
    icon: Home,
    plannedIntegrations: ["Firebase Firestore", "FastAPI Backend"],
  },
  {
    id: "pollution-history",
    label: "Pollution History",
    shortTitle: "History",
    description:
      "Planned historical air quality observations and personal exposure tracking.",
    icon: History,
    plannedIntegrations: ["OpenAQ", "Open-Meteo Air Quality API", "Firebase Firestore"],
  },
];

export const PLANNED_INTEGRATIONS: PlannedIntegration[] = [
  {
    name: "Open-Meteo Air Quality API",
    category: "Air Quality Forecast",
    purpose: "Hourly urban pollutant & AQI forecasts",
    statusLabel: "Connected",
  },
  {
    name: "OpenAQ",
    category: "Ground Sensors",
    purpose: "Real-world air monitoring station readings",
    statusLabel: "Planned",
  },
  {
    name: "Firebase Firestore",
    category: "Database",
    purpose: "Household profiles & saved history",
    statusLabel: "Planned",
  },
  {
    name: "Gemini API",
    category: "AI Reasoning",
    purpose: "Personalized guidance & chat assistant",
    statusLabel: "Planned",
  },
];
