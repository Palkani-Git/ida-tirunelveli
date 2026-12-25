import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';

/** App shell: shows the current page and keeps the page description up to date for search engines. */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  host: { style: 'display: contents' },
})
export class App {
  constructor() {
    const router = inject(Router);
    const route = inject(ActivatedRoute);
    const meta = inject(Meta);
    router.events.subscribe((e) => {
      if (!(e instanceof NavigationEnd)) return;
      let r = route.snapshot;
      while (r.firstChild) r = r.firstChild;
      const d = r.data['description'];
      if (d) meta.updateTag({ name: 'description', content: d });
    });
  }
}
