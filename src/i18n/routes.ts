import { DEFAULT_LOCALE, isEnabledLocale, type Locale } from '../config/locales';

export const frenchRoutes = {
  home: '/',
  aboutIndex: '/nous-connaitre/',
  aboutHistory: '/nous-connaitre/notre-histoire/',
  aboutFounderSpeech: '/nous-connaitre/discours-fondateur/',
  aboutVision: '/nous-connaitre/vision-missions/',
  aboutOrganization: '/nous-connaitre/organisation/',
  aboutByzantineChant: '/nous-connaitre/le-chant-byzantin/',
  aboutAccounts: '/nous-connaitre/nos-comptes/',
  academyIndex: '/academie/',
  academyProject: '/academie/projet-academique/',
  academyTraditions: '/academie/cinq-traditions/',
  academyProgression: '/academie/parcours-progression/',
  academyTeachers: '/academie/enseignants-chefs-de-choeur/',
  academyJoin: '/academie/rejoindre/',
  trainingIndex: '/formations/',
  trainingDiscover: '/formations/decouvrir/',
  trainingBeginner: '/formations/debutant/',
  trainingIntermediate: '/formations/intermediaire/',
  trainingAdvanced: '/formations/avance/',
  trainingWorkshops: '/formations/ateliers-masterclasses/',
  trainingChoirLeaders: '/formations/chefs-de-choeur/',
  trainingCalendar: '/formations/calendrier-inscriptions/',
  liturgicalIndex: '/activites-liturgiques/',
  liturgicalSaintJean: '/activites-liturgiques/saint-jean-koukouzele/',
  liturgicalBulgarian: '/activites-liturgiques/chorale-bulgare/',
  liturgicalGreek: '/activites-liturgiques/chorale-grecque/',
  liturgicalAntiochian: '/activites-liturgiques/chorale-antiochienne/',
  liturgicalRomanian: '/activites-liturgiques/chorale-roumaine/',
  liturgicalSerbian: '/activites-liturgiques/chorale-serbe/',
  eventsIndex: '/evenements/',
  eventsConcerts: '/evenements/les-concerts/',
  eventsAgenda: '/evenements/agenda/',
  eventsArchives: '/evenements/archives/',
  eventsPropose: '/evenements/proposer-un-concert/',
  researchIndex: '/recherche-publications/',
  researchAxes: '/recherche-publications/axes-de-recherche/',
  researchArchives: '/recherche-publications/archives/',
  researchScores: '/recherche-publications/partitions-manuscrits/',
  researchPublications: '/recherche-publications/publications/',
  researchResources: '/recherche-publications/ressources-pedagogiques/',
  researchConferences: '/recherche-publications/conferences-colloques/',
  researchMedia: '/recherche-publications/mediatheque/',
  partnersIndex: '/partenaires/',
  partnersAcademic: '/partenaires/universitaires/',
  partnersCultural: '/partenaires/culturels/',
  partnersInstitutions: '/partenaires/institutions/',
  partnersParishes: '/partenaires/paroisses-communautes/',
  partnersPatrons: '/partenaires/mecenes/',
  partnersBecome: '/partenaires/devenir-partenaire/',
  supportIndex: '/soutenir/',
  supportDonate: '/soutenir/faire-un-don/',
  supportJoin: '/soutenir/adherer/',
  supportPatron: '/soutenir/devenir-mecene/',
  supportVolunteer: '/soutenir/devenir-benevole/',
  supportConcert: '/soutenir/soutenir-un-concert/',
  supportAcademy: '/soutenir/soutenir-academie/',
  supportUse: '/soutenir/utilisation-des-dons/',
  pressIndex: '/presse-contact/',
  pressSpace: '/presse-contact/espace-presse/',
  pressReleases: '/presse-contact/communiques/',
  pressDossier: '/presse-contact/dossier-de-presse/',
  pressPhotos: '/presse-contact/photographies-officielles/',
  pressMediaKit: '/presse-contact/kit-media/',
  pressInterview: '/presse-contact/interview/',
  pressProgrammeConcert: '/presse-contact/programmer-un-concert/',
  pressProfessionalContact: '/presse-contact/contact-professionnel/',
  legalNotices: '/mentions-legales/',
  privacy: '/confidentialite/',
  cookies: '/cookies/',
  accessibility: '/accessibilite/',
  credits: '/credits/',
} as const;

export type RouteKey = keyof typeof frenchRoutes;
export type RouteTable = Readonly<Record<RouteKey, string>>;

export const routesByLocale: Partial<Record<Locale, RouteTable>> = {
  fr: frenchRoutes,
};

function prefixPathForLocale(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) {
    return pathname;
  }

  return pathname === '/' ? `/${locale}/` : `/${locale}${pathname}`;
}

export function hasRouteTranslation(locale: Locale, route: RouteKey): boolean {
  return routesByLocale[locale]?.[route] !== undefined;
}

export function getRoutePath(locale: Locale, route: RouteKey): string | null {
  if (!isEnabledLocale(locale)) {
    return null;
  }

  const pathname = routesByLocale[locale]?.[route];
  return pathname === undefined ? null : prefixPathForLocale(pathname, locale);
}
