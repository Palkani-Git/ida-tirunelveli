# IDA Tirunelveli Branch website (Angular 20)

This is the final approved website, all 8 pages:
Home, About, Directories, Gallery, Calendar, Matrimony, Careers, Contact.
It matches the approved design link exactly (version 59, 23 Dec 2026).

## 1. Build it (about 2 minutes)

You need Node.js 20.19 or newer (22 or 24 is fine).

```
npm install
npm run build
```

The finished website is now in **`dist/ida-tirunelveli/browser/`**.

To try it on your computer first: `npm start`, then open http://localhost:4200

## 2. Put it on GoDaddy (cPanel)

1. Open cPanel > File Manager > `public_html`.
2. Take a backup of anything already there.
3. Upload **everything inside** `dist/ida-tirunelveli/browser/` into `public_html`
   (the files themselves, not the `browser` folder).
4. Turn on "Show Hidden Files" in File Manager settings and check that **`.htaccess`** is there.
   It is needed so that opening or refreshing a page like `/directories` or `/gallery` works
   (without it, GoDaddy shows a 404 on refresh).
5. Open the site and press Ctrl + F5 once to clear the old cache.

Do not change DNS or email settings. Only the files in `public_html` change.

## 3. The favicon (browser tab icon)

Why it was not showing before: the old project's `favicon.ico` was Angular's default
red "A" icon, not an IDA icon, and the page had no proper icon links.

Now fixed. These files are in `public/` and get copied to the site root on build:
`favicon.ico`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`,
`icon-512.png`, `site.webmanifest`. The links are in `src/index.html`.
Browsers keep old icons for a long time, so test in a private/incognito window.

## 4. How the project is built (for the developer)

- `src/app/app.routes.ts`: one route per page (`/`, `/about`, `/directories`, `/gallery`,
  `/calendar`, `/matrimony`, `/careers`, `/contact`). `/events` redirects to `/calendar`.
  Each page is lazy-loaded and sets its own page title and description.
- `src/app/pages/<page>/`:
  - `<page>.body.html`: the page markup (header, menu, content, footer).
  - `<page>.css`: that page's styles.
  - `<page>.ts`: the component. It puts the markup on screen, then runs the page script.
- `public/js/<page>.js`: each page's behaviour (loader, menu, site search, animations,
  directory search, gallery viewer, forms). Plain browser JavaScript, kept as in the approved design.
- `public/data/directory-data.js`: the member directory (131 dentists).
- `public/data/gallery-data.js`: the gallery list (69 events, 1,789 photos).
- `public/assets/`: logo, photos, illustrations.
  - `assets/gp/*.wasm` are **photo packs**: each holds many WebP photos of one event joined together
    (named .wasm only so any server sends them as plain binary). The gallery page loads a pack and
    shows its photos. `.htaccess` sets the right file type for them. Please keep them as they are.
- Links between pages are normal links, so each page loads fresh with only its own styles and code,
  exactly like the approved design.
- There is no `<base href>` tag on purpose (it breaks the SVG gradients and the `#section` links).
  The base path is set in `src/app/app.config.ts` instead. The site expects to live at the domain root.

## 5. Updating content later

- **Add or change a doctor:** edit `public/data/directory-data.js`. Each doctor is one line:
  `t` TNDC No., `n` name (shown exactly as given), `sort` name used for A–Z sorting,
  `q` qualification, `s` specialty, `a` area, `c` clinic name and address, `p` phone.
  Then build and upload again.
  Private details (home address, date of birth, wedding date, email, blood group, payments,
  IDA ID) must never be added.
- **Text on a page:** edit `src/app/pages/<page>/<page>.body.html`, then build and upload.

## 6. Things still to connect

- **Contact forms** (Home and Contact): for now, Send opens the visitor's email app with the message
  addressed to idatirunelveli@gmail.com. To receive messages directly, connect a form service
  (for example Formspree or Web3Forms) in `public/js/contact.js` and `public/js/home.js`
  (search for `mailto`).
- Calendar, Matrimony and Careers show "under construction" previews. These are planned for later.
