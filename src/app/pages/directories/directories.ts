import { AfterViewInit, Component, ElementRef, ViewEncapsulation, inject } from '@angular/core';
import { mountPage } from '../../core/mount-page';
import markup from './directories.body.html';

/** Directories page. The markup, styles and behaviour come from the approved design (main link v59). */
@Component({
  selector: 'ida-directories-page',
  template: '',
  styleUrl: './directories.css',
  encapsulation: ViewEncapsulation.None,
  host: { style: 'display: contents' },
})
export class DirectoriesPage implements AfterViewInit {
  private host = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    mountPage(this.host.nativeElement, markup, ["/data/directory-data.js", "/js/directories.js"]);
  }
}
