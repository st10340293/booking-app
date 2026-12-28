# Design

One neutral design for every trade (barbershops, hair salons and hairstylists, nail techs, makeup artists). Tokens live on `:root` in `public/app.css`. There are no per-shop themes. Each shop adds a cover photo and logo (Photos tab); without them the page shows a soft colour and the shop's initials.

Principles, from looking at real barber, salon, nail and makeup sites: calm, one accent colour, lots of space, photos do the talking.

Paper `#f4efe6`, surface `#fbf8f2`, ink `#1c1a17`, deep green accent `#1f4d3a`, Cormorant Garamond headings, Hanken Grotesk body, 10px corners.

Rules: body text 4.5:1, borders 3:1. Strict CSP (images are same-origin routes, no inline styles). Photos are centre-cropped and shrunk in the browser before upload (cover 1280x720, logo 256x256 JPEG). Reduced motion respected, 44px tap targets.

## Landing, login, sign up
Landing sections: hero with two real screenshots of example booking pages, trades (illustrations), services as a numbered list, how it works, about us, call to action. Login and sign up are a split layout: green art panel with the four illustrations, plain form on paper.

The `businesses.style` column from migration 002 is no longer read or written. It stays in the database (forward-only migrations, nothing dropped).

## Dark mode
`public/theme.js` (loaded in `<head>` of every page, so there is no flash) sets `data-theme="light|dark"` on `<html>`. A saved choice (`localStorage` key `chairtime.theme`) wins, otherwise the device setting decides, and it follows device changes until the user picks. Dark tokens sit in `app.css` under `:root[data-theme="dark"]`: warm charcoal `#14130f`, text `#efe9dc`, accent lifts to soft green `#8cc3a2` with dark text on it. The landing call-to-action band and the sign-up art panel keep the fixed deep green (`--brand`) in both modes. A 44px round switch (`.theme-btn`, `aria-pressed`) sits in the landing header, the login and sign up pages, the owner top bar and on shop pages. Checked: no text under 4.5:1 (3:1 for large) on landing, login, sign up, shop page and dashboard at 1280 and 390 px, in both modes.
