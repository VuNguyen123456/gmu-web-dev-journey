import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentSurvey } from '../student-list/student-survey.interface';

@Injectable({
  providedIn: 'root',
})
export class StudentSurveyService {
  // Centralized API base URL for all survey CRUD operations.
  private readonly apiUrl = 'http://localhost:8081/api/surveys';

  constructor(private http: HttpClient) {}

  // GET /api/surveys
  // Get all surveys from the API
  getAllSurveys(): Observable<StudentSurvey[]> {
    return this.http.get<StudentSurvey[]>(this.apiUrl);
  }

  // GET /api/surveys/{id}
  // Get a survey by its ID from the API
  getSurveyById(id: number): Observable<StudentSurvey> {
    return this.http.get<StudentSurvey>(`${this.apiUrl}/${id}`);
  }

  // POST /api/surveys
  // Create a new survey in the API
  createSurvey(survey: StudentSurvey): Observable<StudentSurvey> {
    return this.http.post<StudentSurvey>(this.apiUrl, survey);
  }

  // PUT /api/surveys/{id}
  // Update an existing survey in the API
  updateSurvey(id: number, survey: StudentSurvey): Observable<StudentSurvey> {
    return this.http.put<StudentSurvey>(`${this.apiUrl}/${id}`, survey);
  }

  // DELETE /api/surveys/{id}
  // Delete a survey by its ID from the API
  deleteSurvey(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
