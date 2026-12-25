/**
 * Puts a page's markup on screen, then runs its scripts in order (data files first, then the page script).
 * The scripts are plain browser scripts (public/data/*.js and public/js/*.js), loaded exactly as in the
 * approved design, so the page looks and behaves the same.
 */
export function mountPage(host: HTMLElement, markup: string, scripts: string[]): void {
  host.innerHTML = markup;
  const next = (i: number): void => {
    if (i >= scripts.length) return;
    const s = document.createElement('script');
    s.src = scripts[i];
    s.async = false;
    s.onload = () => next(i + 1);
    s.onerror = () => { console.error('Could not load ' + scripts[i]); next(i + 1); };
    document.body.appendChild(s);
  };
  next(0);
}
