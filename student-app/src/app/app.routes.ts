import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Students } from './pages/students/students';
import { StudentDetails } from './pages/student-details/student-details';

export const routes: Routes = [

  { path: 'home', component: Home },

  { path: 'about', component: About },

  { path: 'students', component: Students },

  { path: 'students/:id', component: StudentDetails },

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: '**', redirectTo: 'home' }

];
