import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { mountPage } from '../../core/mount-page';
import markup from './matrimony.body.html';

/** Matrimony page. The markup, styles and behaviour come from the approved design (main link v59). */
@Component({
  selector: 'ida-matrimony-page',
  template: '',
  styleUrl: './matrimony.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class MatrimonyPage implements AfterViewInit {
  private host = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    mountPage(this.host.nativeElement, markup, ["/js/matrimony.js"]);
  }
}
