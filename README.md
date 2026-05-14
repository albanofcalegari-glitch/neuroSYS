# neuroSYS

Plataforma SaaS para profesionales que trabajan con niños con necesidades del neurodesarrollo (TDAH, TEA, dislexia, dificultades sensoriales, funciones ejecutivas, regulación emocional).

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui |
| Backend | Python + FastAPI + SQLAlchemy + Alembic |
| Base de datos | PostgreSQL 16 |
| Infraestructura | Docker Compose |

## Estructura

```
neuroSYS/
  frontend/          # Next.js App Router
  backend/           # FastAPI + SQLAlchemy
  docker-compose.yml # PostgreSQL + Backend
```

## Levantar el proyecto

### 1. Base de datos + Backend (Docker)

```bash
docker-compose up -d
```

Esto levanta:
- PostgreSQL en `localhost:5432`
- API FastAPI en `http://localhost:8000`
- Health check: `http://localhost:8000/health`

### 2. Backend (sin Docker)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000`

### 4. Migraciones (futuro)

```bash
cd backend
alembic revision --autogenerate -m "initial"
alembic upgrade head
```

## Módulos

- **Dashboard** — Resumen general, acciones rápidas, actividad reciente
- **Alumnos** — Gestión de pacientes con tags diagnósticos y objetivos
- **Actividades** — Biblioteca de actividades terapéuticas con filtros
- **Sesiones** — Registro de sesiones con métricas de desempeño
- **Reportes** — Seguimiento de evolución por alumno
- **Configuración** — Perfil profesional y preferencias

## Estado actual

- [x] Frontend navegable con datos mockeados
- [x] Backend FastAPI con estructura preparada
- [x] Modelos SQLAlchemy definidos
- [x] Docker Compose configurado
- [ ] Autenticación JWT completa
- [ ] Conexión frontend ↔ backend
- [ ] Gráficos de evolución
- [ ] Exportación PDF de reportes
- [ ] IA para sugerencias de actividades
