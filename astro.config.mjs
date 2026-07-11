import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const defaultSiteUrl = 'https://www.choeursbyzantins.fr';
const configuredSiteUrl = process.env.PUBLIC_SITE_URL?.trim() || defaultSiteUrl;

function getSiteUrl(value) {
  const url = new URL(value);

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('PUBLIC_SITE_URL doit utiliser le protocole HTTP ou HTTPS.');
  }

  return url.toString();
}

export default defineConfig({
  site: getSiteUrl(configuredSiteUrl),
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      // Pendant les phases 0–2, seule la page d'accueil est publiable. Les
      // routes de structure sont volontairement `noindex` et hors sitemap.
      filter: (page) => new URL(page).pathname === '/',
    }),
  ],
});
