"""Tests for the GET /health endpoint and CORS configuration."""

from datetime import datetime
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    """GET /health should return HTTP 200 and valid service metadata."""
    response = client.get("/health")

    assert response.status_code == 200
    payload = response.json()

    assert payload["status"] == "ok"
    assert payload["service"] == "AirAware AI Backend"
    assert payload["version"] == "0.1.0"
    assert payload["environment"] == "development"
    # Confirm timestamp is a valid ISO-8601 datetime string
    parsed_time = datetime.fromisoformat(payload["timestamp"])
    assert parsed_time.tzinfo is not None


def test_health_endpoint_allows_frontend_cors_origin() -> None:
    """GET /health should include CORS headers for the local Vite frontend origin."""
    response = client.get(
        "/health",
        headers={"Origin": "http://localhost:5173"},
    )

    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:5173"
