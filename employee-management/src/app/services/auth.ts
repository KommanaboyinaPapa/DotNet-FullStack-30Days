import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface AuthUser {
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  password?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'currentUser';
  private readonly users: AuthUser[] = [
    { email: 'admin@gmail.com', password: 'Admin@123', role: 'ADMIN' },
    { email: 'employee@gmail.com', password: 'Employee@123', role: 'EMPLOYEE' }
  ];

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();
    const user = this.users.find(
      item => item.email.toLowerCase() === normalizedEmail && item.password === password
    );
    if (!user) return false;
    localStorage.setItem(this.storageKey, JSON.stringify({ email: user.email, role: user.role }));
    return true;
  }

  getUser(): AuthUser | null {
    try {
      const value = localStorage.getItem(this.storageKey);
      return value ? JSON.parse(value) as AuthUser : null;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  getRole(): 'ADMIN' | 'EMPLOYEE' | null {
    return this.getUser()?.role ?? null;
  }

  hasRole(role: string): boolean {
    return this.getRole() === role;
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    void this.router.navigate(['/login']);
  }
}
