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
      "Central command view showing system connectivity and upcoming air quality modules.",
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
      "Helps plan outdoor exercise, commuting, and family walks based on real air quality forecasts.",
    icon: Trees,
    plannedIntegrations: ["Open-Meteo Air Quality API", "OpenAQ", "Gemini API"],
  },
  {
    id: "indoor-air-quality-coach",
    label: "Indoor Air Quality Coach",
    shortTitle: "Indoor Coach",
    description:
      "Provides practical ventilation, filtration, and indoor air safety guidance tailored to your home.",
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
      "Conversational air quality assistant powered by Gemini to explain local conditions in simple language.",
    icon: Sparkles,
    plannedIntegrations: ["Gemini API", "FastAPI Backend", "OpenAQ"],
  },
  {
    id: "household-profile",
    label: "Household Profile",
    shortTitle: "Household",
    description:
      "Stores household preferences, sensitivity levels, and home ventilation setup in Firestore.",
    icon: Home,
    plannedIntegrations: ["Firebase Firestore", "FastAPI Backend"],
  },
  {
    id: "pollution-history",
    label: "Pollution History",
    shortTitle: "History",
    description:
      "Tracks historical air quality observations and personal exposure logs over time.",
    icon: History,
    plannedIntegrations: ["OpenAQ", "Open-Meteo Air Quality API", "Firebase Firestore"],
  },
];

export const PLANNED_INTEGRATIONS: PlannedIntegration[] = [
  {
    name: "Open-Meteo Air Quality API",
    category: "Air Quality Forecast",
    purpose: "Hourly urban pollutant & AQI forecasts",
    statusLabel: "Not connected yet",
  },
  {
    name: "OpenAQ",
    category: "Ground Sensors",
    purpose: "Real-world air monitoring station readings",
    statusLabel: "Not connected yet",
  },
  {
    name: "Firebase Firestore",
    category: "Database",
    purpose: "Household profiles & saved history",
    statusLabel: "Not connected yet",
  },
  {
    name: "Gemini API",
    category: "AI Reasoning",
    purpose: "Personalized guidance & chat assistant",
    statusLabel: "Not connected yet",
  },
];
