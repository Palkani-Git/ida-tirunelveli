import { Component, NgZone, OnDestroy, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shell } from '../../core/shell';
import { initDirectories } from './directories.legacy';

@Component({
  selector: 'app-directories',
  imports: [RouterLink],
  templateUrl: './directories.html',
  preserveWhitespaces: true,
})
export class Directories implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly shell = inject(Shell);
  private dispose?: () => void;

  constructor() {
    afterNextRender(() => {
      // DOM-heavy behaviour (search, parallax, animations) runs outside Angular's zone
      this.dispose = this.zone.runOutsideAngular(() => initDirectories(this.shell.pageContext()));
    });
  }

  ngOnDestroy(): void {
    this.dispose?.();
  }
}
