import type { Locale } from '../config/locales';

export const frenchRoutes = {
  home: '/',

  aboutIndex: '/nous-connaitre/',
  aboutHistory: '/nous-connaitre/notre-histoire/',
  aboutFounderSpeech: '/nous-connaitre/discours-fondateur/',
  aboutVision: '/nous-connaitre/vision-missions/',
  aboutOrganization: '/nous-connaitre/organisation/',
  aboutUnesco: '/nous-connaitre/unesco/',
  aboutPartners: '/nous-connaitre/nos-partenaires/',
  aboutAccounts: '/nous-connaitre/comptes-rapports/',
  aboutPress: '/nous-connaitre/ils-parlent-de-nous/',
  aboutContactPro: '/nous-connaitre/contact-pro/',
  aboutResearch: '/nous-connaitre/recherche/',
  aboutPublications: '/nous-connaitre/publications/',
  aboutByzantineChant: '/nous-connaitre/le-chant-byzantin/',

  liturgicalIndex: '/activites-liturgiques/',
  liturgicalPatron: '/activites-liturgiques/saint-jean-koukouzele/',
  liturgicalGreekChoir: '/activites-liturgiques/chorale-grecque/',
  liturgicalBulgarianChoir: '/activites-liturgiques/chorale-bulgare/',
  liturgicalAntiochianChoir: '/activites-liturgiques/chorale-antiochienne/',
  liturgicalRomanianChoir: '/activites-liturgiques/chorale-roumaine/',
  liturgicalSerbianChoir: '/activites-liturgiques/chorale-serbe/',
  liturgicalJoin: '/activites-liturgiques/rejoindre-une-chorale/',

  eventsIndex: '/evenements/',
  eventsConcerts: '/evenements/concerts/',
  eventsFestivals: '/evenements/festivals-byzantins/',
  eventsResidencies: '/evenements/residences-artistiques/',
  eventsConferences: '/evenements/conferences-rencontres/',

  schoolIndex: '/ecole/',
  schoolPresentation: '/ecole/presentation/',
  schoolTrainingPath: '/ecole/parcours-de-formation/',
  schoolCommonCore: '/ecole/socle-commun/',
  schoolSpecializations: '/ecole/specialisations/',
  schoolCycles: '/ecole/cycles-pedagogiques/',
  schoolCertifications: '/ecole/certifications/',
  schoolMasterclasses: '/ecole/stages-masterclasses/',
  schoolYouth: '/ecole/pole-jeunesse/',
  schoolTestimonials: '/ecole/temoignages/',

  supportIndex: '/nous-soutenir/',
  supportDonate: '/nous-soutenir/faire-un-don/',
  supportPatron: '/nous-soutenir/devenir-mecene/',
  supportPartner: '/nous-soutenir/devenir-partenaire/',
  supportJoin: '/nous-soutenir/adherer/',
  supportVolunteer: '/nous-soutenir/devenir-benevole/',

  legalNotices: '/mentions-legales/',
  privacy: '/confidentialite/',
  cookies: '/cookies/',
  accessibility: '/accessibilite/',
  credits: '/credits/',

  /*
   * Alias temporaires conservés pour ne pas casser brutalement le code qui
   * utilisait l’ancienne arborescence. Les URL produites sont déjà les nouvelles.
   */
  academyIndex: '/ecole/',
  trainingIndex: '/ecole/parcours-de-formation/',
  partnersIndex: '/nous-connaitre/nos-partenaires/',
  pressIndex: '/nous-connaitre/ils-parlent-de-nous/',
  researchIndex: '/nous-connaitre/le-chant-byzantin/',
} as const;

export type RouteKey = keyof typeof frenchRoutes;

const routesByLocale: Partial<Record<Locale, Readonly<Record<RouteKey, string>>>> = {
  fr: frenchRoutes,
};

export function getRoutePath(locale: Locale, route: RouteKey): string | null {
  return routesByLocale[locale]?.[route] ?? null;
}

export function hasRouteTranslation(locale: Locale, route: RouteKey): boolean {
  return getRoutePath(locale, route) !== null;
}
