from __future__ import annotations

from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

# Resolve the backend .env file regardless of current working directory.
BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = str(BASE_DIR / ".env")


class Settings(BaseSettings):
    app_name: str = "Document Copilot Backend"
    environment: str = "development"

    supabase_url: str
    supabase_anon_key: str
    supabase_service_role_key: str

    database_url: str

    openai_api_key: str
    openai_embedding_model: str = "text-embedding-3-small"
    openai_embedding_dimensions: int = 1536

    allowed_origins: str = "http://localhost:5173"

    model_name: str = "gpt-4o-mini"
    max_tokens: int = 2048
    temperature: float = 0.0

    model_config = SettingsConfigDict(
        env_file=ENV_PATH,
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )


settings = Settings()
