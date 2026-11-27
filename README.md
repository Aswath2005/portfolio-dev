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

YouTube players load only while at least half visible, and only one player runs at a time. Reel items use Instagram embeds unless an `mp4` path is added to that reel in the content file; optional MP4 previews pause outside the viewport.

Instagram reel embeds are cropped inside their cards. If Instagram's header or footer peeks through, adjust `cropTop`, iframe height, and the iframe `width`/`left` crop in `src/components/ReelEmbed.tsx`.
