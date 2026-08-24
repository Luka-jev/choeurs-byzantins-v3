import { describe, expect, it } from 'vitest';

import {
  DEFAULT_LOCALE,
  enabledLocales,
  localeCodes,
  localeConfig,
  visibleLocales,
} from '../../src/config/locales';
import { getRoutePath, hasRouteTranslation } from '../../src/i18n/routes';

describe('locale configuration', () => {
  it('configures every planned locale while exposing French only', () => {
    expect(localeCodes).toEqual(['fr', 'en', 'el', 'bg', 'ro', 'ar', 'sr', 'ru', 'ka']);

    expect(DEFAULT_LOCALE).toBe('fr');
    expect(enabledLocales).toEqual(['fr']);
    expect(visibleLocales).toEqual(['fr']);
  });

  it('prepares Arabic as RTL without activating it', () => {
    expect(localeConfig.ar.direction).toBe('rtl');
    expect(localeConfig.ar.enabled).toBe(false);
    expect(localeConfig.ar.visible).toBe(false);
  });

  it('does not resolve disabled locales as public routes', () => {
    expect(hasRouteTranslation('en', 'schoolIndex')).toBe(false);
    expect(getRoutePath('en', 'schoolIndex')).toBeNull();

    expect(hasRouteTranslation('fr', 'schoolIndex')).toBe(true);
    expect(getRoutePath('fr', 'schoolIndex')).toBe('/ecole/');

    /*
     * Alias temporaire conservé pour les anciens appels du code.
     * Il résout désormais vers la route canonique de l’École.
     */
    expect(hasRouteTranslation('fr', 'academyIndex')).toBe(true);
    expect(getRoutePath('fr', 'academyIndex')).toBe('/ecole/');
  });
});
