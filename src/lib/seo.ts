import { DEFAULT_LOCALE, isEnabledLocale, localeConfig, type Locale } from '../config/locales';
import { siteConfig } from '../config/site';
import { normalizeRoutePath, toAbsoluteUrl } from './urls';

export interface PublishedTranslation {
  readonly locale: Locale;
  readonly pathname: string;
}

export interface SeoInput {
  readonly siteUrl: string | URL;
  readonly pathname: string;
  readonly title?: string;
  readonly description?: string;
  readonly locale?: Locale;
  readonly imagePath?: string;
  readonly imageAlt?: string;
  readonly noIndex?: boolean;
  readonly publishedTranslations?: readonly PublishedTranslation[];
}

export interface AlternateLink {
  readonly hreflang: Locale;
  readonly href: string;
}

export interface SeoMetadata {
  readonly title: string;
  readonly description: string;
  readonly canonical: string;
  readonly locale: Locale;
  readonly robots: 'index, follow' | 'noindex, nofollow';
  readonly alternates: readonly AlternateLink[];
  readonly openGraph: {
    readonly type: 'website';
    readonly siteName: string;
    readonly title: string;
    readonly description: string;
    readonly url: string;
    readonly locale: string;
    readonly image: string | null;
    readonly imageAlt: string | null;
  };
  readonly twitter: {
    readonly card: 'summary' | 'summary_large_image';
    readonly title: string;
    readonly description: string;
    readonly image: string | null;
    readonly imageAlt: string | null;
  };
}

export function formatSeoTitle(pageTitle?: string): string {
  const normalized = pageTitle?.trim();
  if (normalized === undefined || normalized.length === 0) {
    return siteConfig.defaultTitle;
  }

  return normalized === siteConfig.name
    ? siteConfig.defaultTitle
    : `${normalized}${siteConfig.titleSeparator}${siteConfig.name}`;
}

function buildAlternates(
  siteUrl: string | URL,
  translations: readonly PublishedTranslation[],
): readonly AlternateLink[] {
  const seen = new Set<Locale>();
  const alternates: AlternateLink[] = [];

  for (const translation of translations) {
    if (!isEnabledLocale(translation.locale) || seen.has(translation.locale)) {
      continue;
    }

    seen.add(translation.locale);
    alternates.push({
      hreflang: translation.locale,
      href: toAbsoluteUrl(normalizeRoutePath(translation.pathname), siteUrl),
    });
  }

  return alternates;
}

export function buildSeoMetadata(input: SeoInput): SeoMetadata {
  const locale = input.locale ?? DEFAULT_LOCALE;
  if (!isEnabledLocale(locale)) {
    throw new TypeError(`La locale ${locale} n’est pas activée.`);
  }

  const title = formatSeoTitle(input.title);
  const description = input.description?.trim() || siteConfig.defaultDescription;
  const canonical = toAbsoluteUrl(normalizeRoutePath(input.pathname), input.siteUrl);
  const image =
    input.imagePath === undefined ? null : toAbsoluteUrl(input.imagePath, input.siteUrl);
  const imageAlt = image === null ? null : (input.imageAlt?.trim() ?? null);

  return {
    title,
    description,
    canonical,
    locale,
    robots: input.noIndex === true ? 'noindex, nofollow' : 'index, follow',
    alternates: buildAlternates(input.siteUrl, input.publishedTranslations ?? []),
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      locale: localeConfig[locale].ogLocale,
      image,
      imageAlt,
    },
    twitter: {
      card: image === null ? 'summary' : 'summary_large_image',
      title,
      description,
      image,
      imageAlt,
    },
  };
}
