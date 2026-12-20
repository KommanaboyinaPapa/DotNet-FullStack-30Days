import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'shows', loadComponent: () => import('./pages/shows/shows').then(m => m.ShowsComponent) },
  { path: 'shows/:id', loadComponent: () => import('./pages/show-details/show-details').then(m => m.ShowDetailsComponent) },
  { path: 'shows/:id/episodes', loadComponent: () => import('./pages/episodes/episodes').then(m => m.EpisodesComponent) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundComponent) }
];
