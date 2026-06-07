/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Student list component that loads survey submissions from the backend and supports update/delete actions.
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { StudentSurvey } from './student-survey.interface';
import { StudentSurveyService } from '../services/student-survey.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
// Dependency injection of StudentSurveyService and Router for data operations and navigation.
export class StudentListComponent implements OnInit {
  actionMessage = '';
  errorMessage = '';
  loading = false;

  surveys: StudentSurvey[] = [];

  constructor(
    private surveyService: StudentSurveyService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // List page always loads latest surveys from backend on enter.
    this.loadSurveys();
  }

  // Fetches all surveys from the backend and updates the component state accordingly.
  loadSurveys(): void {
    this.loading = true;
    this.errorMessage = '';

    this.surveyService.getAllSurveys().subscribe({
      next: (data) => {
        this.surveys = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load surveys from backend.';
        this.loading = false;
      },
    });
  }

  // Navigates to the edit page for the selected survey. The form for editing is handled in StudentSurveyComponent.
  onUpdateSurvey(survey: StudentSurvey): void {
    if (!survey.id) {
      return;
    }

    // Edit starts from list page, but form lives in StudentSurveyComponent.
    this.router.navigate(['/survey/edit', survey.id]);
  }

  // Deletes the selected survey and updates the list. Also handles success and error messages.
  onDeleteSurvey(survey: StudentSurvey): void {
    if (!survey.id) {
      return;
    }

    this.surveyService.deleteSurvey(survey.id).subscribe({
      next: () => {
        this.surveys = this.surveys.filter((item) => item.id !== survey.id);
        this.actionMessage = `Survey #${survey.id} deleted successfully.`;
      },
      error: () => {
        this.errorMessage = `Failed to delete survey #${survey.id}.`;
      },
    });
  }
}
