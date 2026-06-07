"""REST API for surveys: `/api/surveys` (list, create, get by id, update, delete).
Routes parse path/query/body, acquire a DB session via dependency injection, delegate to `crud`,
and return JSON or standard status codes (404, 204).call to crud.py to interact with the database.
This is bascially http requests to the database. The give info bacl to who made the request (frontend)
"""

from fastapi import APIRouter, Depends, HTTPException, Response
from sqlmodel import Session

from app import crud
from app.database import get_session
from app.model import StudentSurvey

# APIRouter used to create a router for the surveys. (the controller in Spring)
# It groups all the “survey” API addresses under one base path so you don’t repeat /api/surveys on every function.
router = APIRouter(prefix="/api/surveys", tags=["surveys"])

# Create a new survey.
@router.post("", response_model=StudentSurvey)
def create_survey(survey: StudentSurvey, session: Session = Depends(get_session)):
    return crud.create(session, survey)

# Get all surveys.
@router.get("", response_model=list[StudentSurvey])
def list_surveys(session: Session = Depends(get_session)):
    return crud.get_all(session)

# Get a survey by id.
@router.get("/{survey_id}", response_model=StudentSurvey)
def get_one(survey_id: int, session: Session = Depends(get_session)):
    row = crud.get_by_id(session, survey_id)
    if row is None:
        raise HTTPException(status_code=404, detail=f"Survey not found with id: {survey_id}")
    return row

# Update a survey by id.
@router.put("/{survey_id}", response_model=StudentSurvey)
def update_one(survey_id: int, body: StudentSurvey, session: Session = Depends(get_session)):
    existing = crud.get_by_id(session, survey_id)
    if existing is None:
        raise HTTPException(status_code=404, detail=f"Survey not found with id: {survey_id}")
    return crud.update(session, existing, body)

# Delete a survey by id.
@router.delete("/{survey_id}", status_code=204)
def delete_one(survey_id: int, session: Session = Depends(get_session)):
    existing = crud.get_by_id(session, survey_id)
    if existing is None:
        raise HTTPException(status_code=404, detail=f"Survey not found with id: {survey_id}")
    crud.delete(session, existing)
    return Response(status_code=204)
