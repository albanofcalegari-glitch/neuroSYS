from fastapi import APIRouter

from app.schemas.student import StudentCreate, StudentResponse

router = APIRouter(prefix="/students", tags=["students"])

MOCK_STUDENTS = [
    StudentResponse(
        id=1,
        user_id=1,
        first_name="Lucas",
        last_name="Martinez",
        date_of_birth="2018-03-15",
        diagnostic_tags=["TEA", "TDAH"],
        objectives="Mejorar habilidades de comunicacion social",
        notes="Responde bien a actividades visuales",
        created_at="2026-01-01T00:00:00",
        updated_at="2026-01-01T00:00:00",
    ),
]


@router.get("/", response_model=list[StudentResponse])
async def list_students():
    """List all students (placeholder)."""
    return MOCK_STUDENTS


@router.get("/{student_id}", response_model=StudentResponse)
async def get_student(student_id: int):
    """Get a student by ID (placeholder)."""
    return MOCK_STUDENTS[0]


@router.post("/", response_model=StudentResponse)
async def create_student(student_in: StudentCreate):
    """Create a new student (placeholder)."""
    return StudentResponse(
        id=2,
        user_id=1,
        first_name=student_in.first_name,
        last_name=student_in.last_name,
        date_of_birth=student_in.date_of_birth,
        diagnostic_tags=student_in.diagnostic_tags,
        objectives=student_in.objectives,
        notes=student_in.notes,
        created_at="2026-01-01T00:00:00",
        updated_at="2026-01-01T00:00:00",
    )
