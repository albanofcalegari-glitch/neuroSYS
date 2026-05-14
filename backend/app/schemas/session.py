from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field


class SessionBase(BaseModel):
    student_id: int
    activity_id: Optional[int] = None
    date: date
    duration_minutes: Optional[int] = None
    objective: Optional[str] = None
    observations: Optional[str] = None
    performance_score: Optional[int] = Field(None, ge=1, le=5)
    emotional_state: Optional[str] = None
    attention_level: Optional[str] = None
    frustration_tolerance: Optional[str] = None
    next_steps: Optional[str] = None


class SessionCreate(SessionBase):
    pass


class SessionResponse(SessionBase):
    id: int
    user_id: int
    created_at: datetime

    model_config = {"from_attributes": True}
