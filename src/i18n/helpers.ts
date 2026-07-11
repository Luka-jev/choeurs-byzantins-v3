import {
  DEFAULT_LOCALE,
  isEnabledLocale,
  isLocale,
  localeConfig,
  visibleLocales,
  type Locale,
  type TextDirection,
} from '../config/locales';
import { getRoutePath, type RouteKey } from './routes';
import { getUiText, type UiKey } from './ui';

export interface DocumentLanguageAttributes {
  readonly lang: Locale;
  readonly dir: TextDirection;
}

export function getDocumentLanguageAttributes(locale: Locale): DocumentLanguageAttributes {
  return {
    lang: locale,
    dir: localeConfig[locale].direction,
  };
}

export function isRtlLocale(locale: Locale): boolean {
  return localeConfig[locale].direction === 'rtl';
}

export function detectLocaleFromPathname(pathname: string): Locale {
  const firstSegment = pathname.split('/').find((segment) => segment.length > 0);

  return firstSegment !== undefined && isLocale(firstSegment) && isEnabledLocale(firstSegment)
    ? firstSegment
    : DEFAULT_LOCALE;
}

export function getVisibleLocaleOptions() {
  return visibleLocales.map((locale) => localeConfig[locale]);
}

export function translate(locale: Locale, key: UiKey): string {
  return getUiText(locale, key);
}

export function localizedRoute(locale: Locale, route: RouteKey): string | null {
  return getRoutePath(locale, route);
}
