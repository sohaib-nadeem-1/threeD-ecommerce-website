# NEXORA

A frontend-only 3D electronics store. Next.js (App Router), TypeScript, Tailwind CSS 4, Three.js with React Three Fiber, GSAP, Framer Motion and Zustand. There is no backend, no API and no real payment.

## Run it

    npm install
    npm run dev        # http://localhost:3000

    npm run build && npm start
    npm run typecheck
    npm run lint

Node 20.9 or newer.

## Where things are

    src/app/            routes, one folder per page
    src/components/
      three/            3D models, lighting, scenes
      home/             homepage sections
      products/         cards, shop, gallery, product page
      cart/ checkout/   bag, promo codes, payment form, confirmation
      layout/           navbar, menus, search, footer, page transition
      ui/               buttons, fields, tilt, magnetic, counters
    src/data/           products, categories, discount codes, shipping
    src/store/          Zustand stores: cart, wishlist, last order, overlays
    src/hooks/ src/lib/ src/types/

All layout uses flexbox.

## Product photos

Every photo is a render of the 3D model in `src/components/three/models`, so the hero, the carousel and the photos always match. They are saved in `public/products/<slug>/<color>-<view>.webp`.

After changing a model, a colour or the lighting:

    npm i -D playwright sharp && npx playwright install chromium
    npm run dev                   # terminal 1
    npm run render -- halo-max    # terminal 2, or leave the slug out for all

`/studio` is the page that script drives. It returns 404 in production.

To use real photography instead, put four square images per colour in the same folders with the same names.

## Add a product

Add an entry to `src/data/products.ts`, choose one of the existing `model` kinds, then run the render script for its slug.

## 3D quality

`useSceneQuality` picks a tier per device: `high`, `low` (phones, 4 cores or fewer) or `none` (no WebGL2 or software rendering, which gets a CSS 3D carousel with photos). Add `?scene=high`, `?scene=low` or `?scene=none` to a URL to force one.

## Demo data

Discount codes: `NEXORA10` (10% off), `FUTURE50` ($50 off orders over $400), `SHIPFREE`.
Card fields are kept in component state only. They are never stored or sent.
Ratings and reviews are placeholders.
