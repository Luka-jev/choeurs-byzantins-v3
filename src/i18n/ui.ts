import type { Locale } from '../config/locales';

const frenchUi = {
  'accessibility.skipToContent': 'Aller au contenu',
  'navigation.primary': 'Navigation principale',
  'navigation.secondary': 'Navigation secondaire',
  'navigation.footer': 'Navigation de pied de page',
  'navigation.openMenu': 'Ouvrir le menu',
  'navigation.closeMenu': 'Fermer le menu',
  'navigation.openSection': 'Ouvrir la section',
  'navigation.closeSection': 'Fermer la section',
  'language.selector': 'Choisir la langue',
  'language.current': 'Langue actuelle',
  'actions.join': 'Rejoindre',
  'actions.donate': 'Faire un don',
  'actions.externalLink': 'Ce lien ouvre un site externe',
} as const;

export type UiKey = keyof typeof frenchUi;
export type UiMessages = Readonly<Record<UiKey, string>>;

export const uiByLocale: Partial<Record<Locale, UiMessages>> = {
  fr: frenchUi,
};

export function hasCompleteUiTranslation(locale: Locale): boolean {
  return uiByLocale[locale] !== undefined;
}

export function getUiText(locale: Locale, key: UiKey): string {
  return uiByLocale[locale]?.[key] ?? frenchUi[key];
}
