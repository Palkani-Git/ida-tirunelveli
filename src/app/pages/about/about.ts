import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { mountPage } from '../../core/mount-page';
import markup from './about.body.html';

/** About page. The markup, styles and behaviour come from the approved design (main link v59). */
@Component({
  selector: 'ida-about-page',
  template: '',
  styleUrl: './about.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class AboutPage implements AfterViewInit {
  private host = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    mountPage(this.host.nativeElement, markup, ["/data/gallery-data.js", "/js/about.js"]);
  }
}
