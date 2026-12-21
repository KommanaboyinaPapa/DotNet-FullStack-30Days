import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { departments } from '../models/static-data';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  hospitalName = 'Care & Cure Hospital';
  departments = departments;
  hospitalImage = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80';

  constructor(private router: Router) {}

  bookAppointment(): void {
    void this.router.navigate(['/appointments']);
  }
}
