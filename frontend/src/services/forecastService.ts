
const API_BASE_URL = "http://localhost:8001";

export interface ForecastData {
  source: string;
  data_type: string;
  latitude: number;
  longitude: number;
  timezone: string;
  hourly: {
    time: string[];
    pm2_5: number[];
    pm10: number[];
    nitrogen_dioxide: number[];
    sulphur_dioxide: number[];
    ozone: number[];
    carbon_monoxide: number[];
    us_aqi: number[];
  };
  note: string;
}

export async function fetchForecast(
  latitude: number,
  longitude: number,
): Promise<ForecastData> {
  const url =
    `${API_BASE_URL}/api/forecast/?latitude=${latitude}&longitude=${longitude}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Forecast request failed: HTTP ${response.status}`);
  }

  return response.json() as Promise<ForecastData>;
}
