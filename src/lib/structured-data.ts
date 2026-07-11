import { siteConfig } from '../config/site';
import { toAbsoluteUrl } from './urls';

export interface OrganizationStructuredData {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'Organization';
  readonly name: string;
  readonly url: string;
}

export function buildOrganizationStructuredData(siteUrl: string | URL): OrganizationStructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: toAbsoluteUrl('/', siteUrl),
  };
}

export function serializeStructuredData(data: unknown): string {
  const serialized = JSON.stringify(data);
  if (serialized === undefined) {
    throw new TypeError('Les données structurées ne sont pas sérialisables.');
  }

  return serialized.replace(/</g, '\\u003c');
}
