"""Database engine and request-scoped sessions.
Loads `DATABASE_URL`
SQLModel engine and `get_session()` for FastAPI `Depends()`, so each HTTP request gets its
own session and the connection settings stay in one place.
"""

import os
from pathlib import Path

from dotenv import load_dotenv
from sqlmodel import Session, create_engine

# Load `.env` from project root
_root_env = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(_root_env)

# Default SQLite database URL.
_default_sqlite = "sqlite:///./student_survey.db"
DATABASE_URL = os.getenv("DATABASE_URL", _default_sqlite)

if DATABASE_URL.startswith("sqlite"):
    # SQLite needs this when the same engine is used across FastAPI worker threads.
    _connect_args = {"check_same_thread": False}
else:
    # MySQL: ensure utf8mb4 for consistent emoji/UTF-8 handling.
    # (For MySQL + pymysql this is passed through to the driver.)
    _connect_args = {"charset": "utf8mb4"}

# Create the engine for the database. The engine is a connection to the database.
# The engine is used to create sessions and execute queries. Basically the database connection.
engine = create_engine(
    DATABASE_URL,
    connect_args=_connect_args,
    pool_pre_ping=True,  # helps with stale connections during dev
)

# Patch the MySQL student survey schema if needed.
def patch_mysql_student_survey_schema() -> None:
    """Add `liked_most` (JSON) if the table came from an older app (e.g. Spring) without it.

    `create_all` does not ALTER existing tables, so inserts would fail with “unknown column”.
    Idempotent: skips when the column is already present.
    """
    if engine.dialect.name != "mysql":
        return
    from sqlalchemy import inspect, text

    inspector = inspect(engine)
    if not inspector.has_table("student_survey"):
        return
    col_names = {c["name"] for c in inspector.get_columns("student_survey")}
    if "liked_most" in col_names:
        return
    with engine.begin() as conn:
        conn.execute(text("ALTER TABLE student_survey ADD COLUMN liked_most JSON NULL"))
        conn.execute(text("UPDATE student_survey SET liked_most = '[]' WHERE liked_most IS NULL"))
        conn.execute(text("ALTER TABLE student_survey MODIFY COLUMN liked_most JSON NOT NULL"))

# Get a session for the database. This is a FastAPI dependency.
# Get a session for the database for each request so that each request gets its own session.
def get_session():
    with Session(engine) as session:
        yield session
