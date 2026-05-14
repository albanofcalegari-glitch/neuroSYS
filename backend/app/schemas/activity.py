from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class ActivityBase(BaseModel):
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    suggested_age_min: Optional[int] = None
    suggested_age_max: Optional[int] = None
    difficulty: Optional[int] = Field(None, ge=1, le=5)
    diagnostic_tags: list[str] = []
    skills_worked: list[str] = []
    instructions: Optional[str] = None
    materials: Optional[str] = None
    printable: bool = False


class ActivityCreate(ActivityBase):
    pass


class ActivityResponse(ActivityBase):
    id: int
    user_id: int
    created_at: datetime

    model_config = {"from_attributes": True}
