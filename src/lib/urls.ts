const INTERNAL_URL_BASE = new URL('https://internal.invalid/');

function asUrl(value: string | URL): URL {
  return new URL(typeof value === 'string' ? value : value.href);
}

export function parseHttpsUrl(value: string, label = 'URL'): URL {
  const candidate = value.trim();
  if (candidate.length === 0) {
    throw new TypeError(`${label} ne peut pas être vide.`);
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new TypeError(`${label} doit être une URL absolue valide.`);
  }

  if (parsed.protocol !== 'https:') {
    throw new TypeError(`${label} doit utiliser HTTPS.`);
  }

  if (parsed.username.length > 0 || parsed.password.length > 0) {
    throw new TypeError(`${label} ne doit pas contenir d’identifiants.`);
  }

  return parsed;
}

export function parseOptionalHttpsUrl(value: string | null | undefined, label = 'URL'): URL | null {
  if (value === undefined || value === null || value.trim().length === 0) {
    return null;
  }

  return parseHttpsUrl(value, label);
}

export function parseSiteUrl(value: string | URL): URL {
  const parsed = parseHttpsUrl(asUrl(value).href, 'PUBLIC_SITE_URL');

  if (parsed.pathname !== '/' || parsed.search.length > 0 || parsed.hash.length > 0) {
    throw new TypeError('PUBLIC_SITE_URL doit contenir uniquement l’origine HTTPS du site.');
  }

  return parsed;
}

export function parseOptionalSiteUrl(value: string | null | undefined): URL | null {
  if (value === undefined || value === null || value.trim().length === 0) {
    return null;
  }

  return parseSiteUrl(value);
}

export function normalizeRoutePath(pathname: string): string {
  const candidate = pathname.trim();
  if (!candidate.startsWith('/') || candidate.startsWith('//')) {
    throw new TypeError('Le chemin doit être un chemin interne absolu.');
  }

  const parsed = new URL(candidate, INTERNAL_URL_BASE);
  if (parsed.origin !== INTERNAL_URL_BASE.origin) {
    throw new TypeError('Le chemin doit rester sur le site courant.');
  }

  const normalized = parsed.pathname.replace(/\/{2,}/g, '/');
  return normalized === '/' || normalized.endsWith('/') ? normalized : `${normalized}/`;
}

export function toAbsoluteUrl(path: string, siteUrl: string | URL): string {
  const base = parseSiteUrl(siteUrl);
  const candidate = path.trim();

  if (!candidate.startsWith('/') || candidate.startsWith('//')) {
    throw new TypeError('L’URL à résoudre doit être interne au site.');
  }

  const resolved = new URL(candidate, base);
  if (resolved.origin !== base.origin) {
    throw new TypeError('L’URL résolue doit rester sur le site courant.');
  }

  return resolved.href;
}

export function isExternalUrl(href: string, siteUrl: string | URL): boolean {
  const base = parseSiteUrl(siteUrl);

  try {
    return new URL(href, base).origin !== base.origin;
  } catch {
    return true;
  }
}
