/**
 * Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
 * Landing page component that provides navigation to the survey form and student list.
 */
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
