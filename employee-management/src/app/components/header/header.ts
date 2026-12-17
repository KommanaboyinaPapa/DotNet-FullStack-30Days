import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  styleUrl: './header.css',
  templateUrl: './header.html'
})
export class Header {
  constructor(public auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
