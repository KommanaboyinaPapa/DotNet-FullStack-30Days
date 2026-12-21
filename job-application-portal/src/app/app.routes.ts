import { Routes } from '@angular/router';
import { Home } from './home/home';
import { JobApplicationForm } from './job-application-form/job-application-form';
import { Applications } from './applications/applications';
import { ApplicationDetails } from './application-details/application-details';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'apply', component: JobApplicationForm },
  { path: 'applications', component: Applications },
  { path: 'applications/:id', component: ApplicationDetails },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];
