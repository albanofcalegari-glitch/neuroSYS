from fastapi import APIRouter

router = APIRouter(prefix="/reports", tags=["reports"])


@router.get("/student/{student_id}/summary")
async def get_student_summary(student_id: int):
    """Get a summary report for a student (placeholder)."""
    return {
        "student_id": student_id,
        "student_name": "Lucas Martinez",
        "total_sessions": 12,
        "avg_performance_score": 3.8,
        "most_common_emotional_state": "tranquilo",
        "avg_attention_level": "alto",
        "avg_frustration_tolerance": "media",
        "top_skills_worked": [
            "reconocimiento emocional",
            "secuenciacion",
            "comunicacion verbal",
        ],
        "diagnostic_tags": ["TEA", "TDAH"],
        "last_session_date": "2026-01-10",
        "recommended_next_activities": [
            "Secuencia de emociones avanzada",
            "Juego de roles sociales",
        ],
        "progress_notes": "Mejora sostenida en reconocimiento emocional. "
        "Se recomienda aumentar complejidad gradualmente.",
    }
