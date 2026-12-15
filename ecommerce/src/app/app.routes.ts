import { Routes } from '@angular/router';

import { Login } from '../pages/login/login';
import { Register } from '../pages/register/register';
import { Cart } from '../pages/cart/cart';
import { About } from '../pages/about/about';
import { Contact } from '../pages/contact/contact';
import { Dashboard } from '../pages/dashboard/dashboard';
import { Products } from '../pages/products/products';

export const routes: Routes = [

  { path: '', component: Register },

  { path: 'login', component: Login },

  { path: 'about', component: About },

  { path: 'cart', component: Cart },

  { path: 'contact', component: Contact },

  { path: 'dashboard', component: Dashboard },

  // Display all products
  { path: 'products', component: Products },

  // Display single product using ID
  { path: 'products/:id', component: Products },

  // Invalid URL
  { path: '**', redirectTo: '' }

];
