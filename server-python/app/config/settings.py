from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


@lru_cache
class Settings(BaseSettings):
    node_env: str = "development"
    port: int = 3001
    redirect_port: int = 3001
    frontend_host: str = ""
    postgresql_uri: str = ""
    db_user: str = ""
    db_host: str = ""
    db_name: str = ""
    db_password: str = ""
    db_port: int = 5432
    redis_password: str = ""
    jwt_secret: str = ""
    session_ttl: int = 86400

    model_config = SettingsConfigDict(env_file="../.env")


def get_settings() -> Settings:
    return Settings()
