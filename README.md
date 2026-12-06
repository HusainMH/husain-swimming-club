# HuSaiN Swimming Club — booking site

A phone-first Next.js site where a parent books swim classes:
season → period, time and group → children → family discount → pay → confirmation.

Demo only: no database, login or real payments. The booking is kept in the browser tab (sessionStorage) until it is paid.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000 (use your browser's phone view, or open it on your phone on the same Wi-Fi using your computer's address).

## Where things are

- `design-system/`: the handoff (tokens, component styles, icons, logos, photo). The site imports `tokens.css` and `components/bundle.css` from here, so the look has one source.
- `components/`: React components (season card, chips, child stepper, discount badge, pay button, confirmation toast, and the supporting pieces).
- `app/`: the screens. `app/page.tsx` is home and the season list, then `app/book/class`, `children`, `review`, `pay` and `done`.
- `lib/data.ts`: seasons, periods, times, groups and prices. Edit here to change what is offered.
- `lib/pricing.ts`: the family discount (2 children 10% off, 3 or more 15% off).
