from fastapi import APIRouter

from app.schemas.user import UserResponse

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/me", response_model=UserResponse)
async def get_current_user():
    """Get current user profile (placeholder)."""
    return UserResponse(
        id=1,
        email="demo@neurosys.com",
        full_name="Demo User",
        is_active=True,
        created_at="2026-01-01T00:00:00",
    )
