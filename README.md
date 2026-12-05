# LeanBox

A standalone Next.js landing page and front-end prototype for LeanBox, a Guwahati meal subscription concept.

## Pages

- `/` — home and service overview
- `/menu` — interactive 6-day wheel and sample macros
- `/plans` — meal and budget estimator
- `/delivery` — service-area checker and Google Maps embed
- `/macro-ai` — rule-based meal matcher and concierge preview
- `/login` and `/signup` — demo-only member access
- `/dashboard` — local schedule and subscription-control preview

## Run locally

From this directory:

```bash
npm run dev
```

Login and signup only create a temporary browser-tab session. Passwords are never stored or sent, and this is not secure or real authentication. The menu, meal estimator, delivery-zone checker, schedule controls and nutrition concierge are front-end previews; they do not submit orders, charge payments, or connect to a live AI service. Sample nutrition and delivery information must be verified before launch.

The delivery page opens the address in Google Maps. To enable the embedded map, create a Google Maps Embed API key, restrict it to the deployed site, then set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY` in the environment before building.
