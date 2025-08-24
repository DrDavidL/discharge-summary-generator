import os
from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")
    default_model: str = os.getenv("DEFAULT_MODEL", "gpt-4o-mini")
    allowed_models: List[str] = ["gpt-4o-mini", "gpt-4o", "gpt-5-mini"]
    
    class Config:
        env_file = ".env"

settings = Settings()