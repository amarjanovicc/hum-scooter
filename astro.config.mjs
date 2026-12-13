// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hum-scooter.vercel.app',
  vite: { plugins: [tailwindcss()] },
});
