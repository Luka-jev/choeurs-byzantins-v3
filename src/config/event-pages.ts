export type EventArticleSlug = 'evenements/concerts' | 'evenements/festivals-byzantins';

export type EventTone = 'concert' | 'festival';

export interface EventFact {
  readonly label: string;
  readonly value: string;
}

export interface EventRelatedItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export interface EventArticleProfile {
  readonly slug: EventArticleSlug;
  readonly tone: EventTone;
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imagePosition: string;
  readonly facts: readonly EventFact[];
  readonly quote: string;
  readonly relatedItems: readonly EventRelatedItem[];
}

export interface EventsLandingCard {
  readonly number: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly tone: 'image' | 'light' | 'dark' | 'gold';
  readonly imagePath?: string;
  readonly imageAlt?: string;
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly imagePosition?: string;
}

export interface EventsPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const eventArticleProfiles = {
  'evenements/concerts': {
    slug: 'evenements/concerts',
    tone: 'concert',
    eyebrow: 'Événements · Concerts',
    title: 'Concerts',
    summary:
      'Deux années sur trois, l’association réunit plusieurs traditions chorales dans des lieux patrimoniaux d’exception.',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Affiche du concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 30%',
    facts: [
      {
        label: 'Rythme',
        value: 'Deux années sur trois',
      },
      {
        label: 'Format',
        value: 'Grand concert intercommunautaire',
      },
      {
        label: 'Lieux',
        value: 'Cathédrales, basiliques et sites patrimoniaux',
      },
      {
        label: 'Origine',
        value: 'Concert fondateur à Saint-Denis',
      },
    ],
    quote:
      'Faire vivre des moments d’exception, favoriser la rencontre et révéler au plus grand nombre la richesse du chant byzantin.',
    relatedItems: [
      {
        title: 'Festivals byzantins',
        description:
          'L’ambition internationale et le cycle de participation aux grands rendez-vous spécialisés.',
        href: '/evenements/festivals-byzantins/',
      },
      {
        title: 'Discours fondateur',
        description: 'Relire les mots prononcés au terme du concert du 9 mai 2026.',
        href: '/nous-connaitre/discours-fondateur/',
      },
      {
        title: 'Les chorales',
        description: 'Découvrir les cinq traditions réunies au sein de l’association.',
        href: '/activites-liturgiques/',
      },
    ],
  },
  'evenements/festivals-byzantins': {
    slug: 'evenements/festivals-byzantins',
    tone: 'festival',
    eyebrow: 'Événements · Rayonnement international',
    title: 'Festivals byzantins',
    summary:
      'Tous les trois ans, l’association souhaite inscrire son travail dans l’un des grands rendez-vous internationaux du chant byzantin.',
    imagePath: '/images/basilica-stained-glass.webp',
    imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
    facts: [
      {
        label: 'Cycle envisagé',
        value: 'Un festival international tous les trois ans',
      },
      {
        label: 'Direction artistique',
        value: 'Mission confiée à Vasile Ionescu',
      },
      {
        label: 'Objectif',
        value: 'Excellence, progression et reconnaissance des pairs',
      },
      {
        label: 'Langue',
        value: 'Faire rayonner le chant byzantin en français',
      },
    ],
    quote:
      'Confronter le travail de l’ensemble aux plus hauts standards afin de progresser, de fédérer les traditions et de représenter la France avec ambition.',
    relatedItems: [
      {
        title: 'Concerts',
        description: 'Les grands rendez-vous organisés dans les lieux patrimoniaux.',
        href: '/evenements/concerts/',
      },
      {
        title: 'Vision & missions',
        description: 'Comprendre l’ambition de transmission et de rayonnement.',
        href: '/nous-connaitre/vision-missions/',
      },
      {
        title: 'Chorale roumaine',
        description: 'Découvrir Vasile Ionescu et la jeune formation qu’il dirige.',
        href: '/activites-liturgiques/chorale-roumaine/',
      },
    ],
  },
} as const satisfies Record<EventArticleSlug, EventArticleProfile>;

export const eventArticleSlugs = [
  'evenements/concerts',
  'evenements/festivals-byzantins',
] as const satisfies readonly EventArticleSlug[];

export const eventsLandingCards = [
  {
    number: '01',
    eyebrow: 'Rendez-vous majeurs',
    title: 'Concerts',
    description:
      'Des rencontres chorales dans des cathédrales, basiliques et lieux patrimoniaux emblématiques.',
    href: '/evenements/concerts/',
    tone: 'image',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Affiche du concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 31%',
  },
  {
    number: '02',
    eyebrow: 'International',
    title: 'Festivals byzantins',
    description:
      'Se confronter aux meilleurs ensembles, progresser et faire rayonner le chant byzantin en français.',
    href: '/evenements/festivals-byzantins/',
    tone: 'dark',
  },
  {
    number: '03',
    eyebrow: 'Création',
    title: 'Résidences artistiques',
    description:
      'Créer un temps long de travail, de recherche musicale et de transmission entre artistes.',
    href: '/evenements/residences-artistiques/',
    tone: 'light',
    imagePath: '/images/basilica-hero.webp',
    imageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    imageWidth: 2200,
    imageHeight: 1650,
    imagePosition: 'center 44%',
  },
  {
    number: '04',
    eyebrow: 'Dialogue',
    title: 'Conférences & rencontres',
    description: 'Faire dialoguer chanteurs, chefs de chœur, chercheurs, institutions et publics.',
    href: '/evenements/conferences-rencontres/',
    tone: 'gold',
  },
] as const satisfies readonly EventsLandingCard[];

export const eventsPrinciples = [
  {
    number: '01',
    title: 'Créer la rencontre',
    description:
      'Chaque événement réunit des communautés, des traditions et des publics autour d’une expérience musicale commune.',
  },
  {
    number: '02',
    title: 'Choisir des lieux porteurs de sens',
    description:
      'Cathédrales, basiliques et sites patrimoniaux donnent au chant un cadre historique, culturel et spirituel à sa mesure.',
  },
  {
    number: '03',
    title: 'Viser l’excellence',
    description:
      'Le travail collectif, la confrontation aux pairs et les échéances artistiques stimulent une progression durable.',
  },
] as const satisfies readonly EventsPrinciple[];

export function isEventArticleSlug(value: string): value is EventArticleSlug {
  return value in eventArticleProfiles;
}

export function getEventArticleProfile(slug: string): EventArticleProfile | undefined {
  return isEventArticleSlug(slug) ? eventArticleProfiles[slug] : undefined;
}
