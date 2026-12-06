# HuSaiN Swimming Club — booking site

A phone-first Next.js site where a parent books swim classes:
season → period, time and group → children → family discount → pay → confirmation.

Live: https://husain-swimming-club.vercel.app

Demo only: no database, login or real payments. The booking is kept in the browser tab (sessionStorage) until it is paid.

## Run it

```
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked, use `npm.cmd install` and `npm.cmd run dev`.

Then open http://localhost:3000 (use your browser's phone view, or open it on your phone on the same Wi-Fi using your computer's address).

## Deploy

Every push to `main` on GitHub deploys to Vercel production automatically:

```
git add -A
git commit -m "Describe the change"
git push
```

## Where things are

- `design-system/`: the handoff (tokens, component styles, icons, logos, photo). The site imports `tokens.css` and `components/bundle.css` from here, so the look has one source.
- `components/`: React components (season card, chips, child stepper, discount badge, pay button, confirmation toast, and the supporting pieces).
- `screens/`: one file per step (`home`, `class`, `children`, `review`, `pay`, `done`). `app/page.tsx` shows the current step, which lives after `#` in the address (e.g. `#children`).
- `lib/data.ts`: seasons, periods, times, groups and prices. Edit here to change what is offered.
- `lib/pricing.ts`: the family discount (2 children 10% off, 3 or more 15% off).
- `npm run build` also writes a static copy to `out/` (used for the claude.ai page). Vercel runs a plain `next build` (see `vercel.json`).
