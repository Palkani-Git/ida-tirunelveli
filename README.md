# IDA Tirunelveli – Angular 20

Angular 20 port of the "IDA Tirunelveli Developer Preview" static site (Home, About, Directories).
Standalone components, lazy-loaded routes, no backend (sample data lives in the page scripts).

## Run

```bash
npm install
npm start            # http://localhost:4200
npm run build        # production build -> dist/ida-tirunelveli/browser
```

Needs Node 20.19+ / 22 and internet access for Google Fonts (Raleway, Inter, JetBrains Mono).
When hosting the build, configure the server to fall back to `index.html` for unknown paths
(`/about`, `/directories`).

## Structure

```
public/assets/                 images
src/styles/*.css               original CSS, one file per page, scoped under html.pg-home / pg-about / pg-directories
src/app/app.*                  shell: loader, <app-header>, <router-outlet>, <app-footer>, toast
src/app/layout/header|footer   shared header, mobile drawer, footer, search dialog
src/app/core/shell.ts          loader, header shadow, drawer, search dialog, toast, reveal / count-up, anchor handling
src/app/pages/<page>/          <page>.html (template), <page>.ts (component), <page>.legacy.ts (DOM behaviour)
```

## Notes

* The page CSS is scoped per route through a class on `<html>` (set in `app.ts`), so the three
  pages can keep their own slightly different rules without clashing.
* `*.legacy.ts` files are the original page scripts (directory search, bearers, gallery, enquiry form,
  hero parallax) ported as-is and cleaned up on route change. They run outside Angular's zone.
  Next step if you want a "pure Angular" codebase: move these into signals + `@for` templates.
* Removed from the preview: the "Preview states" switcher on the Directories page.
* Footer text still says "High-fidelity preview ... sample content and stock photos" – update before launch.
