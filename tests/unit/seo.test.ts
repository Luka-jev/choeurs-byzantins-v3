import { describe, expect, it } from 'vitest';

import { siteConfig } from '../../src/config/site';
import { buildSeoMetadata, formatSeoTitle } from '../../src/lib/seo';
import {
  buildOrganizationStructuredData,
  serializeStructuredData,
} from '../../src/lib/structured-data';

const siteUrl = 'https://www.choeursbyzantins.fr/';

describe('SEO metadata', () => {
  it('uses approved global copy and builds a canonical URL', () => {
    const metadata = buildSeoMetadata({
      siteUrl,
      pathname: '/nous-connaitre',
      title: 'Nous connaître',
    });

    expect(metadata.title).toBe('Nous connaître — Chœurs Byzantins');
    expect(metadata.description).toBe(siteConfig.defaultDescription);
    expect(metadata.canonical).toBe('https://www.choeursbyzantins.fr/nous-connaitre/');
    expect(metadata.openGraph.url).toBe(metadata.canonical);
    expect(metadata.openGraph.locale).toBe('fr_FR');
    expect(metadata.twitter.card).toBe('summary');
  });

  it('does not emit disabled or unprovided language alternates', () => {
    const metadata = buildSeoMetadata({
      siteUrl,
      pathname: '/',
      publishedTranslations: [
        { locale: 'fr', pathname: '/' },
        { locale: 'en', pathname: '/' },
      ],
    });

    expect(metadata.alternates).toEqual([
      { hreflang: 'fr', href: 'https://www.choeursbyzantins.fr/' },
    ]);
    expect(() => buildSeoMetadata({ siteUrl, pathname: '/', locale: 'ar' })).toThrow(
      /n’est pas activée/,
    );
  });

  it('supports noindex and an optional local social image', () => {
    const metadata = buildSeoMetadata({
      siteUrl,
      pathname: '/brouillon/',
      noIndex: true,
      imagePath: '/social/page.jpg',
      imageAlt: 'Visuel éditorial',
    });

    expect(metadata.robots).toBe('noindex, nofollow');
    expect(metadata.openGraph.image).toBe('https://www.choeursbyzantins.fr/social/page.jpg');
    expect(metadata.twitter.card).toBe('summary_large_image');
  });

  it('uses the global title when no page title is supplied', () => {
    expect(formatSeoTitle()).toBe(siteConfig.defaultTitle);
    expect(formatSeoTitle('Chœurs Byzantins')).toBe(siteConfig.defaultTitle);
  });
});

describe('Organization structured data', () => {
  it('contains only verified minimal organization information', () => {
    const organization = buildOrganizationStructuredData(siteUrl);

    expect(organization).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Chœurs Byzantins',
      url: siteUrl,
    });
    expect(organization).not.toHaveProperty('address');
    expect(organization).not.toHaveProperty('email');
    expect(organization).not.toHaveProperty('identifier');
  });

  it('escapes markup before insertion into a script element', () => {
    expect(serializeStructuredData({ value: '</script>' })).toContain('\\u003c/script>');
  });
});
