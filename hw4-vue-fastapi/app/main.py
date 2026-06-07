"""FastAPI application entry for the student survey API.
Creates the app, mounts the survey router under the usual FastAPI patterns, and runs
startup work: create tables from SQLModel metadata if needed, then patch older MySQL
schemas when required. Run with Uvicorn (e.g. port 8081) so the Vue dev proxy can reach `/api`.
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from sqlmodel import SQLModel

from app.database import engine, patch_mysql_student_survey_schema
from app.routers.surveys import router as surveys_router

# Lifespan is a FastAPI dependency. It is used to create a session for the database.
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure tables exist (dev convenience; use Alembic for production migrations).
    SQLModel.metadata.create_all(engine)
    patch_mysql_student_survey_schema()
    # Everything before the yield is executed right after application startup and before the first request. Ex: To create the tables and patch the schema
    yield
    # Everything after the yield is executed right before application shutdown and after the last request. Ex: To clean up

# Create the FastAPI app.
app = FastAPI(title="Student Survey API", lifespan=lifespan)
app.include_router(surveys_router)
