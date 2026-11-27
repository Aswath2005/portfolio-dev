# Devadathan S B — Portfolio

A dark portfolio for cinematographer and filmmaker Devadathan S B, built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion and Lenis. The site is statically exported for deployment to Vercel; no backend is required.

## Run locally

```bash
npm install
npm run dev
```

Create the deployable static site with `npm run build`. The exported site is written to `out/`.

## Content and assets

All editable portfolio copy, film details, social links and contact details are in [`src/data/content.ts`](./src/data/content.ts). Replace bracketed values only after confirming them with Devadathan.

Project thumbnails load first. Selecting a project opens a dialog with the available details; the film link opens directly on YouTube. Instagram reels use locally stored poster images and load a single Instagram iframe in place when selected.

Reel poster images live in `public/reels/` and are referenced by each item in `src/data/content.ts`. Replace them with approved stills using the same paths and filenames. The reel iframe is cropped inside its card; if Instagram's header or caption appears, adjust its offset and dimensions for `.reel-frame iframe` in `src/app/globals.css`.

The static export uses `next/image` with unoptimized local assets, so image optimization is handled by the provided, reasonably sized image files rather than a runtime image service.
