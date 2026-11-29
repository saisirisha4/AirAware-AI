
from fastapi import APIRouter, HTTPException, Query
import httpx

from app.core.config import get_settings

router = APIRouter(prefix="/api/air-quality", tags=["Air Quality"])

CPCB_API_URL = (
    "https://api.data.gov.in/resource/"
    "3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69"
)


@router.get("/")
async def get_air_quality(
    state: str = Query(default="Andhra Pradesh"),
    city: str | None = Query(default=None),
):
    settings = get_settings()

    if not settings.cpcb_api_key:
        raise HTTPException(
            status_code=500,
            detail="CPCB API key is missing."
        )

    params = {
        "api-key": settings.cpcb_api_key,
        "format": "json",
        "offset": 0,
        "limit": 5,
        "filters[state]": state,
    }

    if city:
        params["filters[city]"] = city.replace(" ", "_")

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.get(
                CPCB_API_URL,
                params=params,
                headers={"User-Agent": "Mozilla/5.0"},
            )
            response.raise_for_status()
            data = response.json()

        return {
            "source": "CPCB via data.gov.in",
            "state": state,
            "city": city,
            "total_records": data.get("total"),
            "records": data.get("records", []),
            "note": "Official CPCB station readings.",
        }

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"CPCB API returned status {exc.response.status_code}",
        )

    except httpx.RequestError:
        return {
            "source": "CPCB via data.gov.in",
            "state": state,
            "city": city,
            "total_records": 0,
            "records": [],
            "note": (
                "Live CPCB readings are temporarily unavailable. "
                "Please try again later."
            ),
        }
