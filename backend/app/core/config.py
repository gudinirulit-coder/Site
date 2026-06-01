from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Параметры подключения к PostgreSQL (см. docker-compose, сервис postgres)."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql://autello:changeme@postgres:5432/autello"
    api_prefix: str = "/api"


settings = Settings()
