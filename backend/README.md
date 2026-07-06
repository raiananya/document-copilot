# Backend — Document Copilot

Quick guide to run and manage the FastAPI backend for local development.

Prerequisites
- Python 3.12+
- `uv` installed (see project README)

Setup
1. From the repo root, create or refresh the backend virtual environment and install dependencies:

```powershell
cd backend
\.venv\Scripts\python.exe -m venv .venv
\.venv\Scripts\python.exe -m pip install --upgrade pip
\.venv\Scripts\python.exe -m pip install uv
uv sync
```

Run (development)

Option A — activate venv and use `uv` directly:

```powershell
cd backend
\.venv\Scripts\Activate.ps1
uv run uvicorn app.main:app --reload
```

Option B — run via the venv Python module:

```powershell
cd backend
\.venv\Scripts\python.exe -m uv run uvicorn app.main:app --reload
```

Health check

```powershell
curl http://localhost:8000/
```

Common tasks
- Reinstall deps: `uv sync --clear`
- Run alembic migrations: `uv run alembic upgrade head`
- Run tests: `uv run pytest`

Notes
- The project uses `app.config.settings` for environment configuration. Ensure required env vars (Supabase, OpenAI, DATABASE_URL) are set in `backend/.env` or the system environment.
- Use the backend interpreter `backend/.venv/Scripts/python.exe` in VS Code for correct linting and imports.
