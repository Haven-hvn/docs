import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://haven-hvn.github.io',
  base: '/docs/',
  integrations: [mdx(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fredoka',
      cssVariable: '--font-editorial',
      weights: ['500', '600', '700'],
      styles: ['normal'],
      optimizedFallbacks: false,
    },
    {
      provider: fontProviders.google(),
      name: 'Space Grotesk',
      cssVariable: '--font-institution',
      weights: ['400', '500', '600', '700'],
      optimizedFallbacks: false,
    },
    {
      provider: fontProviders.google(),
      name: 'Space Mono',
      cssVariable: '--font-ledger',
      weights: ['400', '700'],
      optimizedFallbacks: false,
    },
    {
      provider: fontProviders.google(),
      name: 'Silkscreen',
      cssVariable: '--font-pixel',
      weights: ['400', '700'],
      optimizedFallbacks: false,
    },
  ],
});
