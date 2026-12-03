import { Component, NgZone, OnDestroy, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shell } from '../../core/shell';
import { initAbout } from './about.legacy';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  preserveWhitespaces: true,
})
export class About implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly shell = inject(Shell);
  private dispose?: () => void;

  constructor() {
    afterNextRender(() => {
      // DOM-heavy behaviour (search, parallax, animations) runs outside Angular's zone
      this.dispose = this.zone.runOutsideAngular(() => initAbout(this.shell.pageContext()));
    });
  }

  ngOnDestroy(): void {
    this.dispose?.();
  }
}
