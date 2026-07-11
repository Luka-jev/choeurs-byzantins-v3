import { describe, expect, it } from 'vitest';

import {
  DEFAULT_LOCALE,
  enabledLocales,
  localeCodes,
  localeConfig,
  visibleLocales,
} from '../../src/config/locales';
import {
  detectLocaleFromPathname,
  getDocumentLanguageAttributes,
  getVisibleLocaleOptions,
  isRtlLocale,
} from '../../src/i18n/helpers';
import { getRoutePath, hasRouteTranslation } from '../../src/i18n/routes';

describe('locale configuration', () => {
  it('configures every planned locale while exposing French only', () => {
    expect(localeCodes).toEqual(['fr', 'en', 'el', 'bg', 'ro', 'ar', 'sr', 'ru', 'ka']);
    expect(DEFAULT_LOCALE).toBe('fr');
    expect(enabledLocales).toEqual(['fr']);
    expect(visibleLocales).toEqual(['fr']);
    expect(getVisibleLocaleOptions().map(({ code }) => code)).toEqual(['fr']);
  });

  it('prepares Arabic as RTL without activating it', () => {
    expect(localeConfig.ar.direction).toBe('rtl');
    expect(localeConfig.ar.enabled).toBe(false);
    expect(localeConfig.ar.visible).toBe(false);
    expect(isRtlLocale('ar')).toBe(true);
    expect(getDocumentLanguageAttributes('ar')).toEqual({
      lang: 'ar',
      dir: 'rtl',
    });
  });

  it('does not resolve disabled locales as public routes', () => {
    expect(detectLocaleFromPathname('/ar/academie/')).toBe('fr');
    expect(hasRouteTranslation('en', 'academyIndex')).toBe(false);
    expect(getRoutePath('en', 'academyIndex')).toBeNull();
    expect(getRoutePath('fr', 'academyIndex')).toBe('/academie/');
  });
});
