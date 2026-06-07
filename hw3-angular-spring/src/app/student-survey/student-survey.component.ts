/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Student survey form component that supports both creating and editing submissions via the backend API.
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentSurveyService } from '../services/student-survey.service';
import { StudentSurvey } from '../student-list/student-survey.interface';

// These 2 handle the connection between the component and the HTML file
// So no <link rel="stylesheet" href="student-survey.component.css"> needed at all
// templateUrl: './student-survey.component.html',
// styleUrls: ['./student-survey.component.css']

@Component({
  selector: 'app-student-survey',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterModule],
  templateUrl: './student-survey.component.html',
  styleUrls: ['./student-survey.component.css'],
})
export class StudentSurveyComponent implements OnInit {
  surveyForm: FormGroup;
  // If an id is present in route, component runs in edit mode.
  surveyId: number | null = null;
  isEditMode = false;

  // Error / status messages
  zipStatusMessage = '';
  submitStatusMessage = '';
  submitStatusType: 'success' | 'error' = 'success';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private surveyService: StudentSurveyService,
  ) {
    this.surveyForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.pattern('^[a-zA-Z]+$')]],
      lastName: ['', [Validators.required, Validators.pattern('^[a-zA-Z]+$')]],
      streetAddress: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      zip: ['', [Validators.required]],
      // Accept digits with optional separators like space, dash, or parentheses.
      telephone: [
        '',
        [Validators.required, Validators.pattern('^[0-9()\\-\\s]{7,20}$')],
      ],
      email: ['', [Validators.required, Validators.email]],
      surveyDate: ['', [Validators.required]],

      likedMost: this.fb.array([]),
      interestSource: ['', [Validators.required]],
      recommendation: ['', [Validators.required]],

      comments: [''],
    });
  }

  ngOnInit(): void {
    // Edit mode is determined by route: /survey/edit/:id
    // Create mode route (/survey) has no id param.
    // Route /survey/edit/:id sets id param; /survey has no id.
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    this.surveyId = Number(idParam);
    this.isEditMode = true;
    this.loadSurveyForEdit(this.surveyId);
  }

  get likedMost(): FormArray {
    return this.surveyForm.get('likedMost') as FormArray;
  }

  // Helper methods for managing the likedMost FormArray based on checkbox interactions in the template.
  isLikedMostSelected(value: string): boolean {
    return this.likedMost.value.includes(value);
  }

  // Toggles the presence of a value in the likedMost FormArray based on checkbox state.
  toggleLikedMost(value: string, checked: boolean): void {
    const idx = this.likedMost.controls.findIndex((c) => c.value === value);
    if (checked && idx === -1) {
      this.likedMost.push(this.fb.control(value));
    } else if (!checked && idx !== -1) {
      this.likedMost.removeAt(idx);
    }
  }

  // Handles form submission for both create and edit modes. Validates the form, constructs the payload, and makes the appropriate API call (POST for create, PUT for edit). Also manages success and error messages.
  onSubmit(): void {
    this.zipStatusMessage = '';
    this.submitStatusMessage = '';
    this.submitStatusType = 'success';
    this.surveyForm.markAllAsTouched();

    if (this.surveyForm.invalid) {
      this.submitStatusType = 'error';
      this.submitStatusMessage = 'Please complete all required fields correctly.';
      return;
    }

    const payload: StudentSurvey = this.surveyForm.getRawValue() as StudentSurvey;
    // REST behavior switches by mode:
    // - edit mode -> PUT /api/surveys/{id}
    // - create mode -> POST /api/surveys
    // Use PUT when editing existing survey, POST when creating a new one.
    if (this.isEditMode && this.surveyId !== null) {
      this.surveyService.updateSurvey(this.surveyId, payload).subscribe({
        next: () => {
          this.submitStatusType = 'success';
          this.submitStatusMessage = 'Survey updated successfully.';
          this.router.navigateByUrl('/student-list');
        },
        error: () => {
          this.submitStatusType = 'error';
          this.submitStatusMessage = 'Failed to update survey. Please try again.';
        },
      });
      return;
    }

    this.surveyService.createSurvey(payload).subscribe({
      next: () => {
        this.submitStatusType = 'success';
        this.submitStatusMessage = 'Survey submitted successfully.';
        this.surveyForm.reset();
        this.likedMost.clear();
      },
      error: () => {
        this.submitStatusType = 'error';
        this.submitStatusMessage = 'Failed to submit survey. Please try again.';
      },
    });
  }

  // Resets the form and navigates back to the list page. Also clears any status messages.
  onCancel(): void {
    this.zipStatusMessage = '';
    this.surveyForm.reset();
    this.likedMost.clear();
    this.router.navigateByUrl('/');
  }

  // Populate city/state based on ZIP code using HttpClient
  populateFromZIPCode(zip: string): void {
    if (!zip) {
      this.zipStatusMessage = 'Please enter a zip code.';
      this.surveyForm.patchValue({ city: '', state: '' });
      return;
    }

    this.zipStatusMessage = 'Checking zip...';
    this.surveyForm.patchValue({ city: '', state: '' });

    this.http.get<any>('assets/zipcodes.json').subscribe({
      next: (response) => {
        const zipcodeData = response.zipcodes?.find(
          (item: any) => item.zip === zip,
        );

        if (zipcodeData) {
          this.zipStatusMessage = '';
          this.surveyForm.patchValue({
            city: zipcodeData.city,
            state: zipcodeData.state,
          });
        } else {
          this.zipStatusMessage = 'Invalid zip';
          this.surveyForm.patchValue({ city: '', state: '' });
        }
      },
      error: (error) => {
        this.zipStatusMessage = 'Error loading zipcodes';
        this.surveyForm.patchValue({ city: '', state: '' });
        console.error('Error:', error);
      },
    });
  }

  // Loads survey data for editing based on the provided ID. Pre-fills the form with existing data from the backend so that the user can edit current persisted values. Also handles error cases when loading fails.
  private loadSurveyForEdit(id: number): void {
    this.submitStatusMessage = '';
    // Pre-fill form values from backend so user edits current persisted data.
    this.surveyService.getSurveyById(id).subscribe({
      next: (survey) => {
        this.surveyForm.patchValue({
          firstName: survey.firstName,
          lastName: survey.lastName,
          streetAddress: survey.streetAddress,
          city: survey.city,
          state: survey.state,
          zip: survey.zip,
          telephone: survey.telephone,
          email: survey.email,
          surveyDate: survey.surveyDate,
          interestSource: survey.interestSource,
          recommendation: survey.recommendation,
          comments: survey.comments,
        });

        this.likedMost.clear();
        (survey.likedMost || []).forEach((item) => {
          this.likedMost.push(this.fb.control(item));
        });
      },
      error: () => {
        this.submitStatusType = 'error';
        this.submitStatusMessage = 'Failed to load survey for editing.';
      },
    });
  }
}
