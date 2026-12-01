from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings

app = FastAPI(title=settings.app_name, version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Content-Type"],
)


@app.get(f"{settings.api_prefix}/health", tags=["health"])
def health_check() -> dict[str, str]:
    """Confirm that the API process is responding; no dependency checks yet."""
    return {"status": "ok", "service": "bi-saas-api"}
