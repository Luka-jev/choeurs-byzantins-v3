import fs from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';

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

async function loadLocalEnvFile(filePath) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    for (const rawLine of content.split('\n')) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) {
        continue;
      }
      const eqIndex = line.indexOf('=');
      if (eqIndex === -1) {
        continue;
      }
      const key = line.slice(0, eqIndex).trim();
      const value = line
        .slice(eqIndex + 1)
        .trim()
        .replace(/^['"]|['"]$/g, '');
      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  } catch {
    // Aucun fichier .env local présent.
  }
}

function sanitizeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 120) || 'fichier';
}

function localRegistrationApiPlugin() {
  return {
    name: 'local-registration-api',
    configureServer(server) {
      server.middlewares.stack.unshift({
        route: '',
        handle: async (req, res, next) => {
          const pathname = (req.url || '').split('?')[0];
          if (
            req.method !== 'POST' ||
            (pathname !== '/api/inscription' && pathname !== '/api/inscription/')
          ) {
            next();
            return;
          }

          await loadLocalEnvFile(path.resolve(process.cwd(), '.env'));

          try {
            const chunks = [];
            for await (const chunk of Readable.from(req)) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            const bodyBuffer = Buffer.concat(chunks);
            const protocol = req.headers['x-forwarded-proto'] || 'http';
            const host = req.headers.host || 'localhost:4321';
            const requestUrl = `${protocol}://${host}/api/inscription`;
            const headers = new Headers();
            for (const [key, value] of Object.entries(req.headers)) {
              if (typeof value === 'string') {
                headers.set(key, value);
              } else if (Array.isArray(value)) {
                headers.set(key, value.join(', '));
              }
            }

            const webRequest = new Request(requestUrl, {
              method: 'POST',
              headers,
              body: bodyBuffer,
            });

            const mod = await server.ssrLoadModule('/api/inscription.ts');
            const response = await mod.POST(webRequest);
            const rawPayload = await response.text();

            if (response.ok) {
              const parsed = JSON.parse(rawPayload);
              if (parsed.email) {
                const stamp = new Date().toISOString().replace(/[:.]/g, '-');
                const slug = sanitizeFileName(
                  parsed.email.fileName.replace(/^inscription-|\.eml$/g, ''),
                );
                const targetDir = path.resolve(
                  process.cwd(),
                  '.local-inscriptions',
                  `${stamp}-${slug}`,
                );
                await fs.mkdir(targetDir, { recursive: true });
                await fs.writeFile(
                  path.join(targetDir, parsed.email.fileName),
                  parsed.email.eml,
                  'utf8',
                );
                await fs.writeFile(path.join(targetDir, 'email.html'), parsed.email.html, 'utf8');
                await fs.writeFile(path.join(targetDir, 'email.txt'), parsed.email.text, 'utf8');
              }
            }

            res.statusCode = response.status;
            res.setHeader(
              'Content-Type',
              response.headers.get('Content-Type') || 'application/json',
            );
            res.end(rawPayload);
          } catch (error) {
            console.error('Local /api/inscription error:', error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                success: false,
                message: 'Erreur interne lors du traitement du formulaire.',
              }),
            );
          }
        },
      });
    },
  };
}

export default defineConfig({
  site: getSiteUrl(configuredSiteUrl),
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,

  vite: {
    plugins: [localRegistrationApiPlugin()],
  },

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
