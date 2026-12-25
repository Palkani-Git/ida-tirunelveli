import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { mountPage } from '../../core/mount-page';
import markup from './careers.body.html';

/** Careers page. The markup, styles and behaviour come from the approved design (main link v59). */
@Component({
  selector: 'ida-careers-page',
  template: '',
  styleUrl: './careers.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class CareersPage implements AfterViewInit {
  private host = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    mountPage(this.host.nativeElement, markup, ["/js/careers.js"]);
  }
}
