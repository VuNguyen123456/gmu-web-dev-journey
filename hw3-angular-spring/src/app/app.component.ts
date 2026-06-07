/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Root Angular component that hosts the router outlet for the app.
 */
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'student_survey';
}

// Root component of the application. It is the first component to be loaded when the application starts. It is also the parent component of all other components in the application. It is responsible for hosting the router outlet, which is used to display the different views of the application.
// Usually host the router outlet in the app component, but it can be hosted in any other component.

// Usually contain like:
  // navbar
  // router-outlet