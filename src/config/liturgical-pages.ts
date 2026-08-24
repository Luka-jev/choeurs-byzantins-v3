import type { EditorialVariant } from './about-pages';

export type ChoirTone = 'hellenic' | 'bulgarian' | 'antiochian' | 'romanian' | 'serbian';

export type ChoirProfileSlug =
  | 'activites-liturgiques/chorale-grecque'
  | 'activites-liturgiques/chorale-bulgare'
  | 'activites-liturgiques/chorale-antiochienne'
  | 'activites-liturgiques/chorale-roumaine'
  | 'activites-liturgiques/chorale-serbe';

export type LiturgicalArticleSlug = 'activites-liturgiques/saint-jean-koukouzele';

export interface LiturgicalFact {
  readonly label: string;
  readonly value: string;
}

export interface ChoirProfile {
  readonly slug: ChoirProfileSlug;
  readonly tone: ChoirTone;
  readonly tradition: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imagePosition: string;
  readonly facts: readonly LiturgicalFact[];
  readonly quote: string;
  readonly relatedSlugs: readonly ChoirProfileSlug[];
}

export interface LiturgicalLandingCard {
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

export interface LiturgicalPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface LiturgicalRelatedItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export interface LiturgicalPagePresentation {
  readonly variant: EditorialVariant;
  readonly heroImagePath: string;
  readonly heroImageAlt: string;
  readonly heroImageWidth: number;
  readonly heroImageHeight: number;
  readonly heroImagePosition: string;
  readonly relatedItems: readonly LiturgicalRelatedItem[];
}

export const choirProfiles = {
  'activites-liturgiques/chorale-grecque': {
    slug: 'activites-liturgiques/chorale-grecque',
    tone: 'hellenic',
    tradition: 'Tradition grecque',
    title: 'Chorale grecque',
    shortTitle: 'Grecque',
    summary:
      'La Chorale grecque de la Cathédrale Saint-Stéphane fait vivre à Paris la tradition musicale du Patriarcat œcuménique de Constantinople.',
    imagePath: '/images/basilica-stained-glass.webp',
    imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
    facts: [
      {
        label: 'Direction',
        value: 'Lambros Taklis',
      },
      {
        label: 'Ensemble',
        value: 'Environ 10 chanteurs',
      },
      {
        label: 'Ancrage',
        value: 'Cathédrale Saint-Stéphane, Paris',
      },
      {
        label: 'Tradition',
        value: 'Patriarcat œcuménique de Constantinople',
      },
    ],
    quote:
      'Préserver un héritage séculaire tout en lui offrant une présence nouvelle dans le paysage culturel contemporain.',
    relatedSlugs: [
      'activites-liturgiques/chorale-bulgare',
      'activites-liturgiques/chorale-antiochienne',
      'activites-liturgiques/chorale-serbe',
    ],
  },
  'activites-liturgiques/chorale-bulgare': {
    slug: 'activites-liturgiques/chorale-bulgare',
    tone: 'bulgarian',
    tradition: 'Tradition bulgare',
    title: 'Chorale bulgare',
    shortTitle: 'Bulgare',
    summary:
      'Un petit ensemble de chantres bénévoles au service fidèle des offices, de la prière et du patrimoine liturgique bulgare.',
    imagePath: '/images/basilica-rose-window.webp',
    imageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
    facts: [
      {
        label: 'Ensemble',
        value: '3 à 4 chantres bénévoles',
      },
      {
        label: 'Mission',
        value: 'Accompagner les offices liturgiques',
      },
      {
        label: 'Répertoire',
        value: 'Chants liturgiques bulgares',
      },
      {
        label: 'Transmission',
        value: 'Modèles anciens et enseignement oral',
      },
    ],
    quote: 'Servir la prière de l’Église avec simplicité, authenticité et fidélité.',
    relatedSlugs: [
      'activites-liturgiques/chorale-grecque',
      'activites-liturgiques/chorale-roumaine',
      'activites-liturgiques/chorale-serbe',
    ],
  },
  'activites-liturgiques/chorale-antiochienne': {
    slug: 'activites-liturgiques/chorale-antiochienne',
    tone: 'antiochian',
    tradition: 'Tradition antiochienne',
    title: 'Chorale antiochienne',
    shortTitle: 'Antiochienne',
    summary:
      'Une chorale intergénérationnelle où adultes, enfants et jeunes transmettent ensemble une tradition de paix, de prière et de fraternité.',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 34%',
    facts: [
      {
        label: 'Direction actuelle',
        value: 'Hissnia Lemontvert',
      },
      {
        label: 'Ensemble',
        value: 'Environ 18 choristes',
      },
      {
        label: 'Singularité',
        value: 'Une forte présence d’enfants et de jeunes',
      },
      {
        label: 'Transmission',
        value: 'Cours de chorale et pratique liturgique',
      },
    ],
    quote:
      'Faire résonner les voix d’aujourd’hui pour transmettre une tradition qui traverse les générations.',
    relatedSlugs: [
      'activites-liturgiques/chorale-roumaine',
      'activites-liturgiques/chorale-serbe',
      'activites-liturgiques/chorale-grecque',
    ],
  },
  'activites-liturgiques/chorale-roumaine': {
    slug: 'activites-liturgiques/chorale-roumaine',
    tone: 'romanian',
    tradition: 'Tradition roumaine',
    title: 'Chorale roumaine',
    shortTitle: 'Roumaine',
    summary:
      'Une formation récente et fraternelle, réunissant des chanteurs issus de plusieurs paroisses autour du désir d’apprendre et de transmettre.',
    imagePath: '/images/basilica-hero.webp',
    imageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    imageWidth: 2200,
    imageHeight: 1650,
    imagePosition: 'center 42%',
    facts: [
      {
        label: 'Direction',
        value: 'Vasile Ionescu',
      },
      {
        label: 'Ensemble',
        value: 'Environ 12 choristes',
      },
      {
        label: 'Ancrage',
        value: 'Plusieurs paroisses de la région parisienne',
      },
      {
        label: 'Communauté',
        value: 'Saint-Geneviève et Sainte-Parascève',
      },
    ],
    quote:
      'Une tradition ancienne portée par une nouvelle génération de chanteurs et de chefs de chœur.',
    relatedSlugs: [
      'activites-liturgiques/chorale-antiochienne',
      'activites-liturgiques/chorale-bulgare',
      'activites-liturgiques/chorale-serbe',
    ],
  },
  'activites-liturgiques/chorale-serbe': {
    slug: 'activites-liturgiques/chorale-serbe',
    tone: 'serbian',
    tradition: 'Tradition serbe',
    title: 'Chorale serbe',
    shortTitle: 'Serbe',
    summary:
      'La chorale de la paroisse de la Bienheureuse Mère Parascève à Bondy porte l’intuition fondatrice qui a conduit au rassemblement des Chœurs Byzantins.',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 26%',
    facts: [
      {
        label: 'Direction',
        value: 'Teodor',
      },
      {
        label: 'Ensemble',
        value: 'Environ 12 chanteurs',
      },
      {
        label: 'Ancrage',
        value: 'Bienheureuse Mère Parascève, Bondy',
      },
      {
        label: 'Rôle',
        value: 'À l’origine du rassemblement fondateur',
      },
    ],
    quote:
      'Une intuition personnelle devenue une œuvre collective au service de la rencontre et de l’unité.',
    relatedSlugs: [
      'activites-liturgiques/chorale-grecque',
      'activites-liturgiques/chorale-antiochienne',
      'activites-liturgiques/chorale-roumaine',
    ],
  },
} as const satisfies Record<ChoirProfileSlug, ChoirProfile>;

export const choirProfileSlugs = [
  'activites-liturgiques/chorale-grecque',
  'activites-liturgiques/chorale-bulgare',
  'activites-liturgiques/chorale-antiochienne',
  'activites-liturgiques/chorale-roumaine',
  'activites-liturgiques/chorale-serbe',
] as const satisfies readonly ChoirProfileSlug[];

export const liturgicalLandingCards = [
  {
    number: '01',
    eyebrow: 'Saint patron',
    title: 'Saint Jean Koukouzèle',
    description: 'Chantre, compositeur et grande figure médiévale de l’art psaltique byzantin.',
    href: '/activites-liturgiques/saint-jean-koukouzele/',
    tone: 'gold',
  },
  {
    number: '02',
    eyebrow: 'Tradition grecque',
    title: 'Chorale grecque',
    description: 'La tradition du Patriarcat œcuménique à la Cathédrale Saint-Stéphane de Paris.',
    href: '/activites-liturgiques/chorale-grecque/',
    tone: 'image',
    imagePath: '/images/basilica-stained-glass.webp',
    imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
  },
  {
    number: '03',
    eyebrow: 'Tradition bulgare',
    title: 'Chorale bulgare',
    description: 'Un ensemble de chantres bénévoles au service fidèle de la liturgie.',
    href: '/activites-liturgiques/chorale-bulgare/',
    tone: 'image',
    imagePath: '/images/basilica-rose-window.webp',
    imageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
  },
  {
    number: '04',
    eyebrow: 'Tradition antiochienne',
    title: 'Chorale antiochienne',
    description:
      'Une transmission vivante où les enfants et les jeunes occupent une place essentielle.',
    href: '/activites-liturgiques/chorale-antiochienne/',
    tone: 'image',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 34%',
  },
  {
    number: '05',
    eyebrow: 'Tradition roumaine',
    title: 'Chorale roumaine',
    description: 'Une jeune formation fraternelle réunissant des chanteurs de plusieurs paroisses.',
    href: '/activites-liturgiques/chorale-roumaine/',
    tone: 'light',
    imagePath: '/images/basilica-hero.webp',
    imageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    imageWidth: 2200,
    imageHeight: 1650,
    imagePosition: 'center',
  },
  {
    number: '06',
    eyebrow: 'Tradition serbe',
    title: 'Chorale serbe',
    description: 'La chorale de Bondy dont l’élan a conduit au rassemblement fondateur.',
    href: '/activites-liturgiques/chorale-serbe/',
    tone: 'dark',
  },
  {
    number: '07',
    eyebrow: 'Pratiquer',
    title: 'Rejoindre une chorale',
    description:
      'Découvrir les modalités d’accueil, de pratique et de progression au sein des ensembles.',
    href: '/activites-liturgiques/rejoindre-une-chorale/',
    tone: 'gold',
  },
] as const satisfies readonly LiturgicalLandingCard[];

export const liturgicalPrinciples = [
  {
    number: '01',
    title: 'Servir la liturgie',
    description:
      'La voix, le texte et la mélodie se mettent au service de la prière et de la célébration commune.',
  },
  {
    number: '02',
    title: 'Transmettre par la pratique',
    description:
      'L’apprentissage s’enracine dans l’écoute, la répétition, les offices et la relation entre générations.',
  },
  {
    number: '03',
    title: 'Réunir sans uniformiser',
    description:
      'Chaque tradition conserve sa langue, son timbre et sa mémoire tout en participant à une œuvre commune.',
  },
] as const satisfies readonly LiturgicalPrinciple[];

const saintPatronPresentation = {
  variant: 'academic',
  heroImagePath: '/images/basilica-rose-window.webp',
  heroImageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
  heroImageWidth: 1600,
  heroImageHeight: 1200,
  heroImagePosition: 'center',
  relatedItems: [
    {
      title: 'Le chant byzantin',
      description: 'Comprendre l’histoire, les modes et la transmission de cet art vocal.',
      href: '/nous-connaitre/le-chant-byzantin/',
    },
    {
      title: 'Les chorales',
      description: 'Découvrir les cinq traditions réunies au sein de l’association.',
      href: '/activites-liturgiques/',
    },
    {
      title: 'Organisation',
      description: 'Comprendre la présidence tournante et la transmission de l’icône.',
      href: '/nous-connaitre/organisation/',
    },
  ],
} as const satisfies LiturgicalPagePresentation;

export function isChoirProfileSlug(value: string): value is ChoirProfileSlug {
  return value in choirProfiles;
}

export function getChoirProfile(slug: string): ChoirProfile | undefined {
  return isChoirProfileSlug(slug) ? choirProfiles[slug] : undefined;
}

export function getRelatedChoirProfiles(slug: ChoirProfileSlug): readonly ChoirProfile[] {
  return choirProfiles[slug].relatedSlugs.map((relatedSlug) => choirProfiles[relatedSlug]);
}

export function getLiturgicalPagePresentation(
  slug: string,
): LiturgicalPagePresentation | undefined {
  return slug === 'activites-liturgiques/saint-jean-koukouzele'
    ? saintPatronPresentation
    : undefined;
}
