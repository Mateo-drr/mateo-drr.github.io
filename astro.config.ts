import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import site from './site.config';

type FontFile = [file: string, weight: string, style?: 'normal' | 'italic'];

const local = (name: string, cssVariable: `--${string}`, fallbacks: string[], files: [FontFile, ...FontFile[]]) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: {
    variants: files.map(([file, weight, style = 'normal']) => ({
      src: [`./src/assets/fonts/${file}`] as [string],
      weight,
      style,
    })) as [{ src: [string]; weight: string; style: 'normal' | 'italic' }],
  },
});

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [mdx(), sitemap()],
  // The oldest browsers that know `light-dark()`, which every colour here needs. Without this, the build drops
  // the prefix that Safari 17 needs for the blur behind text.
  vite: { build: { cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'] } },
  markdown: { shikiConfig: { theme: 'css-variables' } }, // code colours come from the palette
  // The fonts live in the repo, so visitors and the build never contact a font service.
  fonts: [
    local('Hanken Grotesk', '--font-hanken', ['Helvetica Neue', 'Arial', 'sans-serif'], [
      ['hanken-grotesk-latin-wght-normal.woff2', '100 900'],
      ['hanken-grotesk-latin-wght-italic.woff2', '100 900', 'italic'],
    ]),
    local('JetBrains Mono', '--font-jetbrains', ['Courier New', 'monospace'], [
      ['jetbrains-mono-latin-wght-normal.woff2', '100 800'],
    ]),
  ],
});
