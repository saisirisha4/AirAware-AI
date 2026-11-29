
from fastapi import APIRouter, HTTPException, Query
import httpx

router = APIRouter(prefix="/api/forecast", tags=["Air Quality Forecast"])

OPEN_METEO_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"


@router.get("/")
async def get_air_quality_forecast(
    latitude: float = Query(..., ge=-90, le=90),
    longitude: float = Query(..., ge=-180, le=180),
):
    params = {
        "latitude": latitude,
        "longitude": longitude,
        "hourly": (
            "pm2_5,pm10,nitrogen_dioxide,"
            "sulphur_dioxide,ozone,carbon_monoxide,us_aqi"
        ),
        "timezone": "auto",
        "forecast_days": 1,
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.get(OPEN_METEO_URL, params=params)
            response.raise_for_status()
            data = response.json()

        return {
            "source": "Open-Meteo Air Quality API",
            "data_type": "Model forecast, not live station measurement",
            "latitude": data.get("latitude"),
            "longitude": data.get("longitude"),
            "timezone": data.get("timezone"),
            "hourly": data.get("hourly", {}),
            "note": (
                "US AQI is not Indian CPCB National AQI. "
                "Do not treat this forecast as an official CPCB AQI reading."
            ),
        }

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Forecast provider returned HTTP {exc.response.status_code}",
        )
    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to the Open-Meteo forecast service.",
        )
