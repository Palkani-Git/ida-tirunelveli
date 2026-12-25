import { Routes } from '@angular/router';

/**
 * One route per page. Every page is lazy-loaded, so a visitor only downloads the page they open.
 * Links between pages are normal links (a full page load), exactly like the approved design, so each page
 * starts clean with only its own styles and scripts.
 */
export const routes: Routes = [
  { path: '', title: "IDA Tirunelveli Branch \u00b7 Indian Dental Association", data: { description: "The Tirunelveli Branch of the Indian Dental Association: 300 member dentists, continuing dental education, free screening camps and public awareness across Tirunelveli district." }, loadComponent: () => import('./pages/home/home').then((m) => m.HomePage) },
  { path: 'about', title: "About \u00b7 IDA Tirunelveli Branch", data: { description: "About the Indian Dental Association, Tirunelveli Branch: its history since 1978, founders, office bearers and committee." }, loadComponent: () => import('./pages/about/about').then((m) => m.AboutPage) },
  { path: 'directories', title: "Find a dentist \u00b7 IDA Tirunelveli Branch", data: { description: "Search the member dentists of IDA Tirunelveli by name, TNDC number, specialty or area." }, loadComponent: () => import('./pages/directories/directories').then((m) => m.DirectoriesPage) },
  { path: 'gallery', title: "Gallery \u00b7 IDA Tirunelveli Branch", data: { description: "Photographs from IDA Tirunelveli CDE programmes, community dental health camps, sports meets and meetings." }, loadComponent: () => import('./pages/gallery/gallery').then((m) => m.GalleryPage) },
  { path: 'calendar', title: "Calendar \u00b7 IDA Tirunelveli Branch", data: { description: "Upcoming programmes and meetings of the Indian Dental Association, Tirunelveli Branch." }, loadComponent: () => import('./pages/calendar/calendar').then((m) => m.CalendarPage) },
  { path: 'matrimony', title: "Matrimony \u00b7 IDA Tirunelveli Branch", data: { description: "A matrimony service for the families of IDA Tirunelveli members. Coming soon." }, loadComponent: () => import('./pages/matrimony/matrimony').then((m) => m.MatrimonyPage) },
  { path: 'careers', title: "Careers \u00b7 IDA Tirunelveli Branch", data: { description: "Job openings for dentists in and around Tirunelveli. Coming soon." }, loadComponent: () => import('./pages/careers/careers').then((m) => m.CareersPage) },
  { path: 'contact', title: "Contact \u00b7 IDA Tirunelveli Branch", data: { description: "Contact the Indian Dental Association, Tirunelveli Branch: office address, phone, email and enquiries." }, loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage) },
  { path: 'events', redirectTo: 'calendar' },
  { path: '**', redirectTo: '' },
];
