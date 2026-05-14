from datetime import date, datetime, timezone

from sqlalchemy import (
    Boolean,
    Column,
    Date,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.dialects.postgresql import JSON
from sqlalchemy.orm import relationship

from app.db.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    students = relationship("Student", back_populates="user")
    activities = relationship("Activity", back_populates="user")
    sessions = relationship("Session", back_populates="user")


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)
    date_of_birth = Column(Date, nullable=True)
    diagnostic_tags = Column(JSON, default=list)
    objectives = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    user = relationship("User", back_populates="students")
    sessions = relationship("Session", back_populates="student")


class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(100), nullable=True)
    suggested_age_min = Column(Integer, nullable=True)
    suggested_age_max = Column(Integer, nullable=True)
    difficulty = Column(Integer, nullable=True)  # 1-5
    diagnostic_tags = Column(JSON, default=list)
    skills_worked = Column(JSON, default=list)
    instructions = Column(Text, nullable=True)
    materials = Column(Text, nullable=True)
    printable = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="activities")
    sessions = relationship("Session", back_populates="activity")


class Session(Base):
    __tablename__ = "sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    activity_id = Column(Integer, ForeignKey("activities.id"), nullable=True)
    date = Column(Date, nullable=False)
    duration_minutes = Column(Integer, nullable=True)
    objective = Column(Text, nullable=True)
    observations = Column(Text, nullable=True)
    performance_score = Column(Integer, nullable=True)  # 1-5
    emotional_state = Column(String(50), nullable=True)
    attention_level = Column(String(50), nullable=True)
    frustration_tolerance = Column(String(50), nullable=True)
    next_steps = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", back_populates="sessions")
    student = relationship("Student", back_populates="sessions")
    activity = relationship("Activity", back_populates="sessions")
