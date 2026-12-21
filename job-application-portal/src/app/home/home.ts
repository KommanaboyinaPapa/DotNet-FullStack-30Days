import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  roles = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Software Tester', 'Data Analyst', 'UI/UX Designer'
  ];
}
