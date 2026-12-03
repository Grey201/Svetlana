import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

// Админка /keystatic включается в dev-режиме и в «онлайн»-режиме (см. README).
const isDev = process.argv.includes('dev');
const online = process.env.KEYSTATIC_ONLINE === 'true';

export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  integrations: [react(), ...(isDev || online ? [keystatic()] : [])],
  adapter: online ? (await import('@astrojs/vercel')).default() : undefined,
  vite: { plugins: [tailwindcss()] },
});
