import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { mountPage } from '../../core/mount-page';
import markup from './home.body.html';

/** Home page. The markup, styles and behaviour come from the approved design (main link v59). */
@Component({
  selector: 'ida-home-page',
  template: '',
  styleUrl: './home.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class HomePage implements AfterViewInit {
  private host = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    mountPage(this.host.nativeElement, markup, ["/data/gallery-data.js", "/data/directory-data.js", "/js/home.js"]);
  }
}
