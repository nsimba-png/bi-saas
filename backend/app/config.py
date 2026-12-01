from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Non-secret runtime configuration for the API."""

    app_name: str = "BI SaaS API"
    api_prefix: str = "/api/v1"
    allowed_origins: str = "http://localhost:5173"

    model_config = SettingsConfigDict(env_prefix="API_", env_file=".env", extra="ignore")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


settings = Settings()
