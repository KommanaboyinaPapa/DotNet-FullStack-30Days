import { Routes } from '@angular/router';
import { Appointments } from './appointments/appointments';
import { Home } from './home/home';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'appointments', component: Appointments },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' },
];
