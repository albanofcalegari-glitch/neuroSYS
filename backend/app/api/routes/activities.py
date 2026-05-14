from fastapi import APIRouter

from app.schemas.activity import ActivityCreate, ActivityResponse

router = APIRouter(prefix="/activities", tags=["activities"])

MOCK_ACTIVITIES = [
    ActivityResponse(
        id=1,
        user_id=1,
        title="Secuencia de emociones",
        description="Ordenar tarjetas con expresiones faciales segun la emocion",
        category="Habilidades sociales",
        suggested_age_min=4,
        suggested_age_max=8,
        difficulty=2,
        diagnostic_tags=["TEA"],
        skills_worked=["reconocimiento emocional", "secuenciacion"],
        instructions="Presentar las tarjetas desordenadas y pedir al estudiante que las agrupe por emocion.",
        materials="Tarjetas impresas con expresiones faciales",
        printable=True,
        created_at="2026-01-01T00:00:00",
    ),
]


@router.get("/", response_model=list[ActivityResponse])
async def list_activities():
    """List all activities (placeholder)."""
    return MOCK_ACTIVITIES


@router.get("/{activity_id}", response_model=ActivityResponse)
async def get_activity(activity_id: int):
    """Get an activity by ID (placeholder)."""
    return MOCK_ACTIVITIES[0]


@router.post("/", response_model=ActivityResponse)
async def create_activity(activity_in: ActivityCreate):
    """Create a new activity (placeholder)."""
    return ActivityResponse(
        id=2,
        user_id=1,
        title=activity_in.title,
        description=activity_in.description,
        category=activity_in.category,
        suggested_age_min=activity_in.suggested_age_min,
        suggested_age_max=activity_in.suggested_age_max,
        difficulty=activity_in.difficulty,
        diagnostic_tags=activity_in.diagnostic_tags,
        skills_worked=activity_in.skills_worked,
        instructions=activity_in.instructions,
        materials=activity_in.materials,
        printable=activity_in.printable,
        created_at="2026-01-01T00:00:00",
    )
