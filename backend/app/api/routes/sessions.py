from fastapi import APIRouter

from app.schemas.session import SessionCreate, SessionResponse

router = APIRouter(prefix="/sessions", tags=["sessions"])

MOCK_SESSIONS = [
    SessionResponse(
        id=1,
        user_id=1,
        student_id=1,
        activity_id=1,
        date="2026-01-10",
        duration_minutes=30,
        objective="Trabajar reconocimiento emocional",
        observations="Buen nivel de atencion durante los primeros 20 minutos",
        performance_score=4,
        emotional_state="tranquilo",
        attention_level="alto",
        frustration_tolerance="media",
        next_steps="Aumentar complejidad con emociones mixtas",
        created_at="2026-01-10T10:00:00",
    ),
]


@router.get("/", response_model=list[SessionResponse])
async def list_sessions():
    """List all sessions (placeholder)."""
    return MOCK_SESSIONS


@router.get("/{session_id}", response_model=SessionResponse)
async def get_session(session_id: int):
    """Get a session by ID (placeholder)."""
    return MOCK_SESSIONS[0]


@router.post("/", response_model=SessionResponse)
async def create_session(session_in: SessionCreate):
    """Create a new session (placeholder)."""
    return SessionResponse(
        id=2,
        user_id=1,
        student_id=session_in.student_id,
        activity_id=session_in.activity_id,
        date=session_in.date,
        duration_minutes=session_in.duration_minutes,
        objective=session_in.objective,
        observations=session_in.observations,
        performance_score=session_in.performance_score,
        emotional_state=session_in.emotional_state,
        attention_level=session_in.attention_level,
        frustration_tolerance=session_in.frustration_tolerance,
        next_steps=session_in.next_steps,
        created_at="2026-01-10T10:00:00",
    )
