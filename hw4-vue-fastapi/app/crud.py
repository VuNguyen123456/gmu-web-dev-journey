"""Persistence layer for `StudentSurvey` rows (create, read, update, delete).
These functions take an open SQLModel `Session` and operate only on the database
So actually interacting with the database.
"""

from datetime import date

from sqlmodel import Session, select

from app.model import StudentSurvey

# Normalize survey date from JSON string to datetime.date.
def _normalize_survey_date(survey: StudentSurvey) -> None:
    """JSON may leave surveyDate as a string; SQLite Date column requires datetime.date."""
    d = survey.survey_date
    if isinstance(d, str):
        survey.survey_date = date.fromisoformat(d)

# Get all surveys from the database.
def get_all(session: Session) -> list[StudentSurvey]:
    return list(session.exec(select(StudentSurvey)).all())

# Get a survey by id from the database.
def get_by_id(session: Session, survey_id: int) -> StudentSurvey | None:
    return session.get(StudentSurvey, survey_id)

# Create a new survey in the database.
def create(session: Session, survey: StudentSurvey) -> StudentSurvey:
    # Ensure new row does not reuse a client-sent id
    survey.id = None
    _normalize_survey_date(survey)
    session.add(survey)
    session.commit()
    session.refresh(survey)
    return survey

# Update an existing survey in the database.
def update(session: Session, existing: StudentSurvey, data: StudentSurvey) -> StudentSurvey:
    """Replace fields like the Java PUT handler (missing likedMost -> empty list)."""
    _normalize_survey_date(data)
    existing.first_name = data.first_name
    existing.last_name = data.last_name
    existing.street_address = data.street_address
    existing.city = data.city
    existing.state = data.state
    existing.zip = data.zip
    existing.telephone = data.telephone
    existing.email = data.email
    existing.survey_date = data.survey_date
    existing.liked_most = data.liked_most if data.liked_most is not None else []
    existing.interest_source = data.interest_source
    existing.recommendation = data.recommendation
    existing.comments = data.comments

    session.add(existing) # Add the updated survey to the session.
    session.commit() # Commit the changes to the database.
    session.refresh(existing)
    return existing

# Delete a survey from the database.
def delete(session: Session, survey: StudentSurvey) -> None:
    session.delete(survey)
    session.commit() # Commit after any pending changes