import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  styleUrl: './login.css',
  templateUrl: './login.html'
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit(): void {
    this.errorMessage = '';
    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Email and password are required.';
      return;
    }
    if (!this.auth.login(this.email, this.password)) {
      this.errorMessage = 'Invalid email or password.';
      return;
    }
    void this.router.navigate([this.auth.getRole() === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard']);
  }
}
