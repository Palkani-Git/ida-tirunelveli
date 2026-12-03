import { Injectable, NgZone, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import type { PageCtx } from './page-ctx';

/**
 * Site-wide behaviour that lives outside any single page:
 * loader, sticky-header shadow, mobile drawer, search dialog, toast,
 * scroll-reveal / count-up animations and in-page anchor handling.
 */
@Injectable({ providedIn: 'root' })
export class Shell {
  private readonly router = inject(Router);
  private readonly zone = inject(NgZone);

  private started = false;
  private reduce = false;
  private io?: IntersectionObserver;
  private cio?: IntersectionObserver;
  private toastTimer?: ReturnType<typeof setTimeout>;

  private readonly $ = (id: string) => document.getElementById(id);

  init(): void {
    if (this.started) return;
    this.started = true;
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.zone.runOutsideAngular(() => {
      this.initLoader();
      this.initHeader();
      this.initObservers();
      this.initDelegates();
      this.fillMarq('fmarq', [
        'Healthy smiles, Tirunelveli',
        'Learn together',
        'Serve the district',
        'Since 1986',
      ]);
    });

    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.closeOverlays();
    });
  }

  /** Context object handed to a page; every page gets its own so cleanup is local. */
  pageContext(): PageCtx {
    const cleanups: Array<() => void> = [];
    return {
      say: (m) => this.say(m),
      scan: () => this.scan(),
      fillMarq: (id, words) => this.fillMarq(id, words),
      listen: (target, type, fn, opts) => {
        target.addEventListener(type, fn, opts);
        cleanups.push(() => target.removeEventListener(type, fn, opts));
      },
      dispose: () => {
        cleanups.splice(0).forEach((c) => c());
      },
    };
  }

  say(message: string): void {
    const toast = this.$('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  fillMarq(id: string, words: string[]): void {
    const el = this.$(id);
    if (!el) return;
    const s = words.map((w) => `<span class="w">${w}</span><span class="d"></span>`).join('');
    el.innerHTML = s + s;
  }

  /** Observe any new `.reveal` / `[data-count]` elements currently in the DOM. */
  scan(): void {
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => this.io?.observe(el));
    document.querySelectorAll('[data-count]').forEach((el) => this.cio?.observe(el));
  }

  // ---------------------------------------------------------------- loader
  private initLoader(): void {
    const loader = this.$('loader');
    const count = this.$('ld-count');
    if (!loader || !count) return;
    const root = document.documentElement;
    let p = 0;
    let done = false;
    let cur = 0;
    let tgt = 0;
    let raf = 0;

    const paint = () => {
      const ring = this.$('ldRing');
      const liquid = this.$('ldLiquid');
      const dot = this.$('ldDot');
      if (ring) ring.style.strokeDashoffset = String(100 - cur);
      if (liquid) liquid.setAttribute('transform', `translate(0 ${(94 - (66 * cur) / 100).toFixed(2)})`);
      if (dot) dot.setAttribute('transform', `rotate(${(3.6 * cur).toFixed(2)} 60 60)`);
    };
    const tick = () => {
      cur += (tgt - cur) * 0.12;
      if (Math.abs(tgt - cur) < 0.05) cur = tgt;
      paint();
      raf = cur !== tgt ? requestAnimationFrame(tick) : 0;
    };
    const setP = (v: number) => {
      tgt = v;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const reveal = () => {
      if (done) return;
      done = true;
      setP(100);
      count.textContent = '100';
      setTimeout(
        () => {
          loader.classList.add('leaving');
          document.body.classList.add('revealed');
          setTimeout(() => loader.classList.add('gone'), 650);
        },
        this.reduce ? 0 : 520,
      );
    };

    // Loader only plays on the first page view of a browser session
    if (root.classList.contains('seen')) {
      done = true;
      loader.classList.add('gone');
      requestAnimationFrame(() => document.body.classList.add('revealed'));
      return;
    }
    const iv = setInterval(() => {
      p = Math.min(p + Math.random() * 8 + 3, 92);
      setP(p);
      count.textContent = String(Math.round(p)).padStart(3, '0');
    }, 120);
    const finish = () => {
      clearInterval(iv);
      reveal();
    };
    if (document.readyState === 'complete') setTimeout(finish, this.reduce ? 0 : 700);
    else addEventListener('load', () => setTimeout(finish, this.reduce ? 0 : 700));
    setTimeout(finish, 3200);
  }

  // ---------------------------------------------------------------- header
  private initHeader(): void {
    const hdr = this.$('hdr');
    if (!hdr) return;
    const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 10);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ----------------------------------------------------- scroll animations
  private initObservers(): void {
    this.io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = (el.dataset['delay'] || 0) + 's';
          el.classList.add('in');
          this.io!.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    );

    this.cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          this.cio!.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset['count']);
          const t0 = performance.now();
          const dur = this.reduce ? 1 : 1600;
          const step = (t: number) => {
            let k = Math.min(1, (t - t0) / dur);
            k = 1 - Math.pow(1 - k, 3);
            el.textContent = Math.round(to * k).toLocaleString('en-IN');
            if (k < 1) requestAnimationFrame(step);
          };
          step(t0);
        });
      },
      { threshold: 0.5 },
    );
    this.scan();
  }

  // ------------------------------------------- drawer, search, toast, links
  private setMenu(open: boolean, focus = true): void {
    const drawer = this.$('drawer');
    const scrim = this.$('scrim');
    const mb = this.$('menuBtn');
    if (!drawer || !scrim || !mb) return;
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    mb.setAttribute('aria-expanded', String(open));
    if (focus) (open ? this.$('menuClose') : mb)?.focus();
  }

  private closeOverlays(): void {
    this.setMenu(false, false);
    const dlg = this.$('searchDialog') as HTMLDialogElement | null;
    if (dlg?.open) dlg.close();
  }

  private jump(id: string): void {
    const el = id ? document.getElementById(id) : null;
    if (!el) {
      scrollTo({ top: 0, behavior: this.reduce ? 'auto' : 'smooth' });
      return;
    }
    el.scrollIntoView({ behavior: this.reduce ? 'auto' : 'smooth' });
    if (id === 'main') {
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    }
  }

  private initDelegates(): void {
    const dlg = this.$('searchDialog') as HTMLDialogElement | null;

    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.$('drawer')?.classList.contains('open')) this.setMenu(false);
    });
    dlg?.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });

    document.addEventListener('click', (e) => {
      const t = e.target as Element;
      if (t.closest('#menuBtn')) return this.setMenu(true);
      if (t.closest('#menuClose') || t.closest('#scrim')) return this.setMenu(false);
      if (t.closest('[data-search-open]')) {
        if (dlg?.showModal) {
          dlg.showModal();
          this.$('siteSearch')?.focus();
        }
        return;
      }
      if (t.closest('[data-search-close]')) dlg?.close();

      if (e.defaultPrevented) return; // Angular's RouterLink already handled it

      const soon = t.closest<HTMLElement>('[data-soon]');
      if (soon) {
        e.preventDefault();
        this.closeOverlays();
        this.say(soon.dataset['soon'] ?? '');
        return;
      }
      if (t.closest('.socials a')) {
        e.preventDefault();
        this.say('Social link goes here in the live site');
        return;
      }

      const a = t.closest<HTMLAnchorElement>('a[href]');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href') ?? '';
      if (href.startsWith('#')) {
        // with <base href="/"> a bare "#x" would navigate home, so scroll in place instead
        e.preventDefault();
        this.setMenu(false, false);
        this.jump(href.slice(1));
      } else if (href.startsWith('/') && !href.startsWith('//')) {
        // internal links created by page scripts (e.g. "/directories?q=...")
        e.preventDefault();
        this.zone.run(() => this.router.navigateByUrl(href));
      }
    });
  }
}
