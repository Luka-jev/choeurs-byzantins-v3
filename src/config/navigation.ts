import { frenchRoutes } from '../i18n/routes';
import { isVisibleLocale, type Locale } from './locales';
import { siteSections, type SiteNavigationSection, type SiteSectionId } from './site-sections';

export type PrimaryNavigationId = SiteSectionId;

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

export const primaryNavigationSections: readonly SiteNavigationSection[] = siteSections;

export const primaryNavigation = siteSections.map((section) => ({
  id: section.id,
  label: section.label,
  href: section.href,
})) satisfies readonly PrimaryNavigationItem[];

export const mainNavigation = primaryNavigation;

export const navigationByLocale: Partial<Record<Locale, readonly PrimaryNavigationItem[]>> = {
  fr: primaryNavigation,
};

export function getPrimaryNavigation(locale: Locale): readonly PrimaryNavigationItem[] {
  if (!isVisibleLocale(locale)) {
    return [];
  }

  return navigationByLocale[locale] ?? [];
}

const aboutSection = siteSections.find((section) => section.id === 'about');

if (aboutSection === undefined) {
  throw new Error('La section « Nous connaître » est introuvable.');
}

export const aboutNavigation = [
  {
    label: 'Vue d’ensemble',
    href: aboutSection.href,
  },
  ...aboutSection.children.map((item) => ({
    label: item.label,
    href: item.href,
  })),
  ...(aboutSection.featuredLink === undefined
    ? []
    : [
        {
          label: aboutSection.featuredLink.label,
          href: aboutSection.featuredLink.href,
        },
      ]),
] satisfies readonly NavigationItem[];

export const utilityNavigation = [
  {
    label: 'Ils parlent de nous',
    href: frenchRoutes.aboutPress,
  },
  {
    label: 'Faire un don',
    href: frenchRoutes.supportDonate,
  },
] as const satisfies readonly NavigationItem[];

export const footerNavigationGroups = [
  {
    title: 'Nous connaître',
    items: [
      { label: 'Notre histoire', href: frenchRoutes.aboutHistory },
      {
        label: 'Vision & missions',
        href: frenchRoutes.aboutVision,
      },
      { label: 'Organisation', href: frenchRoutes.aboutOrganization },
      { label: 'UNESCO', href: frenchRoutes.aboutUnesco },
      { label: 'Nos partenaires', href: frenchRoutes.aboutPartners },
      {
        label: 'Comptes & rapports',
        href: frenchRoutes.aboutAccounts,
      },
      { label: 'Ils parlent de nous', href: frenchRoutes.aboutPress },
    ],
  },
  {
    title: 'Activités liturgiques',
    items: [
      {
        label: 'Saint Jean Koukouzèle',
        href: frenchRoutes.liturgicalPatron,
      },
      {
        label: 'Les chorales',
        href: frenchRoutes.liturgicalIndex,
      },
      {
        label: 'Rejoindre une chorale',
        href: frenchRoutes.liturgicalJoin,
      },
    ],
  },
  {
    title: 'Événements & école',
    items: [
      { label: 'Concerts', href: frenchRoutes.eventsConcerts },
      {
        label: 'Festivals byzantins',
        href: frenchRoutes.eventsFestivals,
      },
      {
        label: 'École des Chœurs Byzantins',
        href: frenchRoutes.schoolIndex,
      },
      {
        label: 'Parcours de formation',
        href: frenchRoutes.schoolTrainingPath,
      },
      {
        label: 'Stages & masterclasses',
        href: frenchRoutes.schoolMasterclasses,
      },
    ],
  },
  {
    title: 'Nous soutenir',
    items: [
      { label: 'Faire un don', href: frenchRoutes.supportDonate },
      { label: 'Devenir mécène', href: frenchRoutes.supportPatron },
      {
        label: 'Devenir partenaire',
        href: frenchRoutes.supportPartner,
      },
      { label: 'Adhérer', href: frenchRoutes.supportJoin },
      {
        label: 'Devenir bénévole',
        href: frenchRoutes.supportVolunteer,
      },
    ],
  },
] as const satisfies readonly FooterNavigationGroup[];

export const legalNavigation = [
  {
    label: 'Mentions légales',
    href: frenchRoutes.legalNotices,
  },
  { label: 'Confidentialité', href: frenchRoutes.privacy },
  { label: 'Cookies', href: frenchRoutes.cookies },
  { label: 'Accessibilité', href: frenchRoutes.accessibility },
  { label: 'Crédits', href: frenchRoutes.credits },
] as const satisfies readonly NavigationItem[];

export { siteSections };
