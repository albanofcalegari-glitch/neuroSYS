from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    PROJECT_NAME: str = "neuroSYS"
    DATABASE_URL: str = "postgresql://neurosys:neurosys@localhost:5432/neurosys"
    SECRET_KEY: str = "dev-secret-key-change-in-production-neurosys-2026"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    ALGORITHM: str = "HS256"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
