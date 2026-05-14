from fastapi import APIRouter, HTTPException

from app.schemas.user import UserCreate, UserResponse

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserResponse)
async def register(user_in: UserCreate):
    """Register a new user (placeholder)."""
    return UserResponse(
        id=1,
        email=user_in.email,
        full_name=user_in.full_name,
        is_active=True,
        created_at="2026-01-01T00:00:00",
    )


@router.post("/login")
async def login(email: str, password: str):
    """Login and get access token (placeholder)."""
    return {
        "access_token": "placeholder-jwt-token",
        "token_type": "bearer",
    }
