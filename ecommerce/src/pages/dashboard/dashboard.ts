
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  private router = inject(Router);

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');

    alert('Logged out successfully');

    this.router.navigate(['/login']);
  }
}
