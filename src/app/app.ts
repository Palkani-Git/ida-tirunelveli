import { Component, afterNextRender, inject } from '@angular/core';
import { NavigationStart, Router, RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { Shell } from './core/shell';

const PAGE_CLASSES = ['pg-home', 'pg-about', 'pg-directories'];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  preserveWhitespaces: true,
})
export class App {
  constructor() {
    const router = inject(Router);
    const shell = inject(Shell);

    // Each page's CSS is scoped under html.pg-<page>, so keep that class in sync with the route.
    const setPage = (url: string) => {
      const path = url.split(/[?#]/)[0];
      const cls = path.startsWith('/about')
        ? 'pg-about'
        : path.startsWith('/directories')
          ? 'pg-directories'
          : 'pg-home';
      document.documentElement.classList.remove(...PAGE_CLASSES);
      document.documentElement.classList.add(cls);
    };
    setPage(location.pathname);
    router.events.subscribe((e) => {
      if (e instanceof NavigationStart) setPage(e.url);
    });

    afterNextRender(() => shell.init());
  }
}
