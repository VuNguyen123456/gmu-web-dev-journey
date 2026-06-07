import { Routes } from '@angular/router';
import { StudentSurveyComponent } from './student-survey/student-survey.component';
import { HomeComponent } from './home/home.component';
import { StudentListComponent } from './student-list/student-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // default route
  // Create flow uses the survey form without an id.
  { path: 'survey', component: StudentSurveyComponent },
  // Edit flow reuses the same survey form and reads :id from route params.
  { path: 'survey/edit/:id', component: StudentSurveyComponent },
  { path: 'student-list', component: StudentListComponent }, // list mode
];
