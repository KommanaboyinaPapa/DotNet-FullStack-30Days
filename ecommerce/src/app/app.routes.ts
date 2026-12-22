import { Component } from '@angular/core';

import { Routes } from '@angular/router';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { Login } from '../pages/login/login';
import { Register } from '../pages/register/register';
import { Cart } from '../pages/cart/cart';
import { About } from '../pages/about/about';
import { Contact } from '../pages/contact/contact';
import { Dashboard } from '../pages/dashboard/dashboard';
import { Products } from '../pages/products/products';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { userAuthGuard } from './guards/user-auth-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },

  { path: 'register', component: Register },

  { path: 'about', component: About },

  { path: 'cart', component: Cart },

  { path: 'contact',
    canActivate:[userAuthGuard],
    data:{role:["user"]},
    component:Contact},


  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [userAuthGuard],
    data: { role: ['admin'] }
  },

  { path: 'products', component: Products },

  { path: 'products/:id', component: Products },

  { path: 'unauthorized', component: Unauthorized },

  { path: '**', component: PageNotFound }

];
