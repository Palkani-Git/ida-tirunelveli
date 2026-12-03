import { Component, NgZone, OnDestroy, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shell } from '../../core/shell';
import { initHome } from './home.legacy';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  preserveWhitespaces: true,
})
export class Home implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly shell = inject(Shell);
  private dispose?: () => void;

  constructor() {
    afterNextRender(() => {
      // DOM-heavy behaviour (search, parallax, animations) runs outside Angular's zone
      this.dispose = this.zone.runOutsideAngular(() => initHome(this.shell.pageContext()));
    });
  }

  ngOnDestroy(): void {
    this.dispose?.();
  }
}
