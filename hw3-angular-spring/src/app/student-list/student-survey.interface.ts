// src/app/student-list/student-survey.interface.ts
export interface StudentSurvey {
  id?: number;
  firstName: string;
  lastName: string;
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  telephone: string;
  email: string;
  surveyDate: string;
  likedMost: string[];
  interestSource: string;
  recommendation: 'Very Likely' | 'Likely' | 'Unlikely';
  comments: string;
}
