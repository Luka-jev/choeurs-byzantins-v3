import { describe, expect, it } from 'vitest';

import { createExternalServices } from '../../src/config/external-services';
import {
  isExternalUrl,
  normalizeRoutePath,
  parseOptionalSiteUrl,
  parseSiteUrl,
  toAbsoluteUrl,
} from '../../src/lib/urls';

describe('URL helpers', () => {
  it('normalizes internal route paths', () => {
    expect(normalizeRoutePath('/academie')).toBe('/academie/');
    expect(normalizeRoutePath('/formations/?source=test#programme')).toBe('/formations/');
    expect(() => normalizeRoutePath('//example.org/path')).toThrow(TypeError);
  });

  it('accepts only a credential-free HTTPS site origin', () => {
    expect(parseOptionalSiteUrl('  ')).toBeNull();
    expect(parseSiteUrl('https://www.choeursbyzantins.fr').href).toBe(
      'https://www.choeursbyzantins.fr/',
    );
    expect(() => parseSiteUrl('http://example.org')).toThrow(/HTTPS/);
    expect(() => parseSiteUrl('https://example.org/site/')).toThrow(/uniquement l’origine/);
  });

  it('builds same-origin absolute URLs', () => {
    expect(toAbsoluteUrl('/nous-connaitre/', 'https://example.org/')).toBe(
      'https://example.org/nous-connaitre/',
    );
    expect(() => toAbsoluteUrl('https://malicious.example/', 'https://example.org/')).toThrow(
      /interne/,
    );
    expect(isExternalUrl('/academie/', 'https://example.org/')).toBe(false);
    expect(isExternalUrl('https://another.example/', 'https://example.org/')).toBe(true);
    expect(isExternalUrl('http://[', 'https://example.org/')).toBe(true);
  });
});

describe('external service configuration', () => {
  it('keeps every absent service unavailable', () => {
    expect(createExternalServices({})).toEqual({
      donation: { available: false, url: null },
      contact: { available: false, url: null },
      newsletter: { available: false, url: null },
    });
  });

  it('validates configured HTTPS endpoints', () => {
    const services = createExternalServices({
      PUBLIC_DONATION_URL: 'https://don.example/choeurs',
      CONTACT_FORM_ENDPOINT: 'https://forms.example/contact',
    });

    expect(services.donation).toEqual({
      available: true,
      url: 'https://don.example/choeurs',
    });
    expect(services.contact.available).toBe(true);
    expect(services.newsletter.available).toBe(false);
    expect(() => createExternalServices({ NEWSLETTER_ENDPOINT: 'http://example.org' })).toThrow(
      /HTTPS/,
    );
  });
});
