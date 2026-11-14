from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent.parent.parent

class Settings(BaseSettings):
    secret_key: str
    database_url: str
    database_url_pooled: str
    smtp_host: str
    smtp_port: str
    smtp_user: str
    smtp_pass: str

    model_config = SettingsConfigDict(env_file=BASE_DIR / ".env")


settings = Settings()
