from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import activities, auth, reports, sessions, students, users


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("neuroSYS API starting...")
    yield


app = FastAPI(
    title="neuroSYS API",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok", "version": "0.1.0"}


# Include all routers under /api/v1
app.include_router(auth.router, prefix="/api/v1")
app.include_router(users.router, prefix="/api/v1")
app.include_router(students.router, prefix="/api/v1")
app.include_router(activities.router, prefix="/api/v1")
app.include_router(sessions.router, prefix="/api/v1")
app.include_router(reports.router, prefix="/api/v1")
