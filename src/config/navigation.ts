import { DEFAULT_LOCALE, isVisibleLocale, type Locale } from './locales';
import { frenchRoutes } from '../i18n/routes';

export type PrimaryNavigationId =
  | 'about'
  | 'academy'
  | 'training'
  | 'liturgical'
  | 'events'
  | 'research'
  | 'partners'
  | 'support'
  | 'press';

export interface PrimaryNavigationItem {
  readonly id: PrimaryNavigationId;
  readonly label: string;
  readonly href: string;
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
}

export interface FooterNavigationGroup {
  readonly title: string;
  readonly items: readonly NavigationItem[];
}

const frenchPrimaryNavigation = [
  {
    id: 'about',
    label: 'Nous connaître',
    href: frenchRoutes.aboutIndex,
  },
  {
    id: 'academy',
    label: 'Académie',
    href: frenchRoutes.academyIndex,
  },
  {
    id: 'training',
    label: 'Formations',
    href: frenchRoutes.trainingIndex,
  },
  {
    id: 'liturgical',
    label: 'Activités liturgiques',
    href: frenchRoutes.liturgicalIndex,
  },
  {
    id: 'events',
    label: 'Festival & événements',
    href: frenchRoutes.eventsIndex,
  },
  {
    id: 'research',
    label: 'Recherche & publications',
    href: frenchRoutes.researchIndex,
  },
  {
    id: 'partners',
    label: 'Partenaires',
    href: frenchRoutes.partnersIndex,
  },
  {
    id: 'support',
    label: 'Soutenir',
    href: frenchRoutes.supportIndex,
  },
  {
    id: 'press',
    label: 'Presse & contact professionnel',
    href: frenchRoutes.pressIndex,
  },
] as const satisfies readonly PrimaryNavigationItem[];

export const navigationByLocale: Partial<Record<Locale, readonly PrimaryNavigationItem[]>> = {
  fr: frenchPrimaryNavigation,
};

export function getPrimaryNavigation(locale: Locale): readonly PrimaryNavigationItem[] {
  if (!isVisibleLocale(locale)) {
    return [];
  }

  return navigationByLocale[locale] ?? [];
}

export const primaryNavigation = getPrimaryNavigation(DEFAULT_LOCALE);

export const mainNavigation = primaryNavigation.slice(0, 6);
export const utilityNavigation = primaryNavigation.slice(6);

export const aboutNavigation = [
  { label: 'Vue d’ensemble', href: frenchRoutes.aboutIndex },
  { label: 'Notre histoire', href: frenchRoutes.aboutHistory },
  { label: 'Discours fondateur', href: frenchRoutes.aboutFounderSpeech },
  { label: 'Vision & missions', href: frenchRoutes.aboutVision },
  { label: 'Organisation', href: frenchRoutes.aboutOrganization },
  { label: 'Le chant byzantin', href: frenchRoutes.aboutByzantineChant },
  { label: 'Nos comptes', href: frenchRoutes.aboutAccounts },
] as const satisfies readonly NavigationItem[];

export const footerNavigationGroups = [
  {
    title: 'Institution',
    items: aboutNavigation.slice(1, 6),
  },
  {
    title: 'Transmission',
    items: [
      { label: 'Académie', href: frenchRoutes.academyIndex },
      { label: 'Formations', href: frenchRoutes.trainingIndex },
      { label: 'Activités liturgiques', href: frenchRoutes.liturgicalIndex },
      { label: 'Festival & événements', href: frenchRoutes.eventsIndex },
      { label: 'Recherche & publications', href: frenchRoutes.researchIndex },
    ],
  },
  {
    title: 'S’engager',
    items: [
      { label: 'Partenaires', href: frenchRoutes.partnersIndex },
      { label: 'Soutenir', href: frenchRoutes.supportIndex },
      { label: 'Presse & contact', href: frenchRoutes.pressIndex },
    ],
  },
] as const satisfies readonly FooterNavigationGroup[];

export const legalNavigation = [
  { label: 'Mentions légales', href: frenchRoutes.legalNotices },
  { label: 'Confidentialité', href: frenchRoutes.privacy },
  { label: 'Cookies', href: frenchRoutes.cookies },
  { label: 'Accessibilité', href: frenchRoutes.accessibility },
  { label: 'Crédits', href: frenchRoutes.credits },
] as const satisfies readonly NavigationItem[];
