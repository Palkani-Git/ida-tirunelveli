import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'IDA Tirunelveli | Indian Dental Association, Tirunelveli Branch',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    title: 'About | IDA Tirunelveli',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'directories',
    title: 'Find a dentist | IDA Tirunelveli',
    loadComponent: () => import('./pages/directories/directories').then((m) => m.Directories),
  },
  { path: '**', redirectTo: '' },
];
