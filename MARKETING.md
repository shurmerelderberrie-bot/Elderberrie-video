# Elderberrie Blue – marketing notes

## Accounts

- Etsy: https://elderberrieblue.etsy.com
- Instagram: @elderberrieblueofficial
- Facebook: Elderberrie Blue
- Pinterest: beccashurmer, board "ElderberrieBlue" (Metricool board ID 92605404777228095)
- Scheduling: Metricool brand "Elderberrie Blue" (timezone Europe/London)
- Assets: Google Drive folder "Elderberrie Blue"

## Brand

- Blue `#2B54AF`, cream `#F6EFE3`, paper `#FBF8F1`
- Fonts: Amatic SC (headings), Lora (body/italic)
- Tagline: "pretty little bits for every occasion"
- Selling point: printable, instant download – no post, no waiting
- Sign-off: Joe & Becca, kitchen table on the Isle of Wight

## Current schedule

Every 2 days, 24 Oct – 23 Dec 2026, on Facebook, Instagram and Pinterest.
10:00 (12:00 on Wednesdays). Post media lives in `social/` and is served to
Metricool from the public raw GitHub URLs.

## Coming soon: website

A website for Elderberrie Blue is being built. When it goes live:

- Point Pinterest pin links at the matching product pages instead of Etsy
- Claim the website on Pinterest (see the Pinterest guide in Drive)
- Add the website to captions and the video end cards (`shop` prop)
- Update Instagram bio link and Facebook page
- Consider website-specific content (launch announcement, how-to-order)

## Templates (npm run dev)

- `Reel` / `Feed` / `Square` – multi-card showcase (CardShowcase)
- `CardPost` – 4:5 still of one card for feed posts
- `ProductReel` – 9:16 Reel for one card: listing photo, mockup video, end card
- `Reels` folder – 31 story reels built from `src/Reels/reels.ts`. Each reel is
  a list of scenes (title, fan, carousel, grid, age, pun, versus, print-and-fold,
  phone checkout, step, buy on both sites, end card) on one of five backgrounds
  (cream, blue, gingham, blush, sage). Card photos are in `public/cards/`, named
  by their elderberrieblue.com product slug. Render with `npm run render:reels`
  (or `npm run render:reels -- pun-cards` for one). Output goes to
  `social/reels/new/`, with captions in `social/reels/new/CAPTIONS.md`.
