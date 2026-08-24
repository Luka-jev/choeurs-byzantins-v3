export const localeCodes = ['fr', 'en', 'el', 'bg', 'ro', 'ar', 'sr', 'ru', 'ka'] as const;

export type Locale = (typeof localeCodes)[number];
export type TextDirection = 'ltr' | 'rtl';

export interface LocaleConfig {
  readonly code: Locale;
  readonly label: string;
  readonly nativeLabel: string;
  readonly direction: TextDirection;
  readonly enabled: boolean;
  readonly visible: boolean;
  readonly ogLocale: string;
}

export const DEFAULT_LOCALE: Locale = 'fr';

export const localeConfig = {
  fr: {
    code: 'fr',
    label: 'Français',
    nativeLabel: 'Français',
    direction: 'ltr',
    enabled: true,
    visible: true,
    ogLocale: 'fr_FR',
  },
  en: {
    code: 'en',
    label: 'Anglais',
    nativeLabel: 'English',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'en_GB',
  },
  el: {
    code: 'el',
    label: 'Grec',
    nativeLabel: 'Ελληνικά',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'el_GR',
  },
  bg: {
    code: 'bg',
    label: 'Bulgare',
    nativeLabel: 'Български',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'bg_BG',
  },
  ro: {
    code: 'ro',
    label: 'Roumain',
    nativeLabel: 'Română',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'ro_RO',
  },
  ar: {
    code: 'ar',
    label: 'Arabe',
    nativeLabel: 'العربية',
    direction: 'rtl',
    enabled: false,
    visible: false,
    ogLocale: 'ar_SA',
  },
  sr: {
    code: 'sr',
    label: 'Serbe',
    nativeLabel: 'Српски',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'sr_RS',
  },
  ru: {
    code: 'ru',
    label: 'Russe',
    nativeLabel: 'Русский',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'ru_RU',
  },
  ka: {
    code: 'ka',
    label: 'Géorgien',
    nativeLabel: 'ქართული',
    direction: 'ltr',
    enabled: false,
    visible: false,
    ogLocale: 'ka_GE',
  },
} as const satisfies Record<Locale, LocaleConfig>;

export function isLocale(value: string): value is Locale {
  return (localeCodes as readonly string[]).includes(value);
}

export function getLocaleConfig(locale: Locale): LocaleConfig {
  return localeConfig[locale];
}

export function isEnabledLocale(locale: Locale): boolean {
  return localeConfig[locale].enabled;
}

export function isVisibleLocale(locale: Locale): boolean {
  return isEnabledLocale(locale) && localeConfig[locale].visible;
}

export const enabledLocales: readonly Locale[] = localeCodes.filter(isEnabledLocale);

export const visibleLocales: readonly Locale[] = localeCodes.filter(isVisibleLocale);

function validateLocaleConfiguration(): void {
  if (!localeConfig[DEFAULT_LOCALE].enabled) {
    throw new Error(`La locale par défaut "${DEFAULT_LOCALE}" doit être activée.`);
  }

  for (const locale of localeCodes) {
    const config = localeConfig[locale];

    if (config.code !== locale) {
      throw new Error(
        `La configuration de la locale "${locale}" utilise un code incohérent : "${config.code}".`,
      );
    }

    if (config.visible && !config.enabled) {
      throw new Error(
        `La locale "${locale}" ne peut pas être visible tant qu'elle n'est pas activée.`,
      );
    }
  }
}

validateLocaleConfiguration();
