# Hum One

**[Open the site](https://hum-scooter.vercel.app)** · [Case study](https://shaghi.com/en/projects/hum-scooter)

![The top of the Hum One page](docs/screenshot.jpg)

Concept landing page for an invented electric scooter brand, built as a portfolio piece.
Hum is not a real company and Hum One is not a real product.

- Astro 7 + Tailwind CSS 4, static output, GSAP (ScrollTrigger) for motion. Deployed on Vercel.
- All visuals are original SVG drawn in code (`src/components/Scooter.astro`, `Motor.astro`).
  The scooter's paint reads the CSS variable `--body`, so the colour picker works without JS (`:has()`).
- Copy lives in `src/data/content.ts`.
- Motion runs only with `prefers-reduced-motion: no-preference`; otherwise the page is static.
- The sign-up form is a demo: nothing is sent or stored.
- Layout inspired by the "E-Scooter Landing Page" community file on Figma. No assets or copy
  from that file are used.

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build
pnpm check
node scripts/make-images.mjs   # after a build: regenerates public/og.png and the touch icon
```
