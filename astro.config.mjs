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

const sitemapPaths = new Set([
  '/',
  '/nous-connaitre/',
  '/nous-connaitre/notre-histoire/',
  '/nous-connaitre/discours-fondateur/',
  '/nous-connaitre/vision-missions/',
  '/nous-connaitre/organisation/',
  '/nous-connaitre/unesco/',
  '/nous-connaitre/le-chant-byzantin/',
]);

export default defineConfig({
  site: getSiteUrl(configuredSiteUrl),
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,

  redirects: {
    '/academie': '/ecole/',
    '/formations': '/ecole/parcours-de-formation/',
    '/partenaires': '/nous-connaitre/nos-partenaires/',
    '/soutenir': '/nous-soutenir/',
    '/presse-contact': '/nous-connaitre/ils-parlent-de-nous/',
    '/nous-connaitre/nos-comptes': '/nous-connaitre/comptes-rapports/',
  },

  integrations: [
    sitemap({
      filter: (page) => sitemapPaths.has(new URL(page).pathname),
    }),
  ],
});
