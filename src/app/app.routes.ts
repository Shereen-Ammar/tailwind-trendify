import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home').then(m => m.Home),
    title: 'home page',
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./components/services/services').then(m => m.Services),
    title: 'services page',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/products/products').then(m => m.Products),
    title: 'products page',
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about').then(m => m.About),
    title: 'about page',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./components/contact/contact').then(m => m.Contact),
    title: 'contact page',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/notfound/notfound').then(m => m.Notfound),
    title: 'Notfound page',
  },
];
