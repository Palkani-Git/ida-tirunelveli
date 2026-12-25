import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { APP_BASE_HREF } from '@angular/common';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    // No <base> tag in index.html (it would break the SVG gradients and the #section links), so the base is set here.
    { provide: APP_BASE_HREF, useValue: '/' },
    provideRouter(routes),
  ],
};
