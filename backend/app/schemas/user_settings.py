from pydantic import BaseModel, ConfigDict


class SettingsUpdate(BaseModel):
    ai_model: str = "Gemini"
    response_style: str = "Balanced"
    theme: str = "Dark"
    memory_enabled: bool = True
    auto_save_memory: bool = True


class SettingsResponse(SettingsUpdate):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)