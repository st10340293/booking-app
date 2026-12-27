# Design

One neutral design for every trade (barbershops, hair salons and hairstylists, nail techs, makeup artists). Tokens live on `:root` in `public/app.css`. There are no per-shop themes. Each shop adds a cover photo and logo (Photos tab); without them the page shows a soft colour and the shop's initials.

Principles, from looking at real barber, salon, nail and makeup sites: calm, one accent colour, lots of space, photos do the talking.

Paper `#f4efe6`, surface `#fbf8f2`, ink `#1c1a17`, deep green accent `#1f4d3a`, Cormorant Garamond headings, Hanken Grotesk body, 10px corners.

Rules: body text 4.5:1, borders 3:1. Strict CSP (images are same-origin routes, no inline styles). Photos are centre-cropped and shrunk in the browser before upload (cover 1280x720, logo 256x256 JPEG). Reduced motion respected, 44px tap targets.

## Landing, login, sign up
Landing sections: hero with two real screenshots of example booking pages, trades (illustrations), services as a numbered list, how it works, about us, call to action. Login and sign up are a split layout: green art panel with the four illustrations, plain form on paper.

The `businesses.style` column from migration 002 is no longer read or written. It stays in the database (forward-only migrations, nothing dropped).
