from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, computed_field


class StudentBase(BaseModel):
    first_name: str
    last_name: str
    date_of_birth: Optional[date] = None
    diagnostic_tags: list[str] = []
    objectives: Optional[str] = None
    notes: Optional[str] = None


class StudentCreate(StudentBase):
    pass


class StudentResponse(StudentBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

    @computed_field
    @property
    def age(self) -> Optional[int]:
        if self.date_of_birth is None:
            return None
        today = date.today()
        return (
            today.year
            - self.date_of_birth.year
            - (
                (today.month, today.day)
                < (self.date_of_birth.month, self.date_of_birth.day)
            )
        )

    model_config = {"from_attributes": True}
