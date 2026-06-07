"""SQLModel table + JSON schema for survey data.
Defines the `student_survey` table basically @Entity in Java
What the table looks like in the database.
What each column is for.
"""

from datetime import date
from typing import Optional

from sqlalchemy import Column, Date, JSON, String, Text
from sqlmodel import Field, SQLModel


class StudentSurvey(SQLModel, table=True):
    """Maps to table `student_survey`. Checkbox list stored as JSON (like a simple element collection)."""

    __tablename__ = "student_survey"

    id: Optional[int] = Field(default=None, primary_key=True)

    first_name: str = Field(alias="firstName", sa_column=Column("first_name", String(255), nullable=False))
    last_name: str = Field(alias="lastName", sa_column=Column("last_name", String(255), nullable=False))
    street_address: str = Field(
        alias="streetAddress", sa_column=Column("street_address", String(512), nullable=False)
    )
    city: str = Field(sa_column=Column("city", String(255), nullable=False))
    state: str = Field(sa_column=Column("state", String(64), nullable=False))
    zip: str = Field(sa_column=Column("zip", String(32), nullable=False))
    telephone: str = Field(sa_column=Column("telephone", String(64), nullable=False))
    email: str = Field(sa_column=Column("email", String(255), nullable=False))

    # String dates from JSON are normalized to date objects in crud.py before INSERT/UPDATE.
    survey_date: date = Field(
        alias="surveyDate",
        sa_column=Column("survey_date", Date, nullable=False),
    )

    liked_most: list[str] = Field(
        default_factory=list,
        alias="likedMost",
        sa_column=Column("liked_most", JSON, nullable=False),
    )

    interest_source: str = Field(
        alias="interestSource", sa_column=Column("interest_source", String(128), nullable=False)
    )
    recommendation: str = Field(sa_column=Column("recommendation", String(128), nullable=False))
    comments: Optional[str] = Field(default=None, sa_column=Column("comments", Text, nullable=True))

    model_config = {
        "populate_by_name": True,  # accept both alias and field name in JSON if needed
    }
