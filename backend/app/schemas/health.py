"""Response schema for the backend health check endpoint."""

from typing import Literal
from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Schema returned by GET /health."""

    status: Literal["ok"]
    service: str
    version: str
    environment: str
    timestamp: str
