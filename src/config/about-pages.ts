export type EditorialVariant = 'default' | 'speech' | 'academic' | 'governance' | 'transparency';

export type SectionCardTone = 'image' | 'light' | 'dark' | 'gold';

export interface AboutLandingCard {
  readonly number: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly tone: SectionCardTone;
  readonly imagePath?: string;
  readonly imageAlt?: string;
  readonly imageWidth?: number;
  readonly imageHeight?: number;
  readonly imagePosition?: string;
}

export interface AboutPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutRelatedItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export interface AboutPagePresentation {
  readonly variant: EditorialVariant;
  readonly heroImagePath: string;
  readonly heroImageAlt: string;
  readonly heroImageWidth: number;
  readonly heroImageHeight: number;
  readonly heroImagePosition: string;
  readonly relatedSlugs: readonly AboutArticleSlug[];
}

export type AboutArticleSlug =
  | 'nous-connaitre/notre-histoire'
  | 'nous-connaitre/vision-missions'
  | 'nous-connaitre/organisation'
  | 'nous-connaitre/discours-fondateur'
  | 'nous-connaitre/unesco'
  | 'nous-connaitre/le-chant-byzantin'
  | 'nous-connaitre/comptes-rapports';

export const aboutPublishedArticleSlugs = [
  'nous-connaitre/notre-histoire',
  'nous-connaitre/vision-missions',
  'nous-connaitre/organisation',
  'nous-connaitre/discours-fondateur',
  'nous-connaitre/unesco',
  'nous-connaitre/le-chant-byzantin',
  'nous-connaitre/comptes-rapports',
] as const satisfies readonly AboutArticleSlug[];

export const aboutLandingCards = [
  {
    number: '01',
    eyebrow: 'Origines',
    title: 'Notre histoire',
    description:
      'D’une paroisse de Bondy à la rencontre de plusieurs traditions sous les voûtes de Saint-Denis.',
    href: '/nous-connaitre/notre-histoire/',
    tone: 'image',
    imagePath: '/images/basilica-hero.webp',
    imageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    imageWidth: 2200,
    imageHeight: 1650,
    imagePosition: 'center 38%',
  },
  {
    number: '02',
    eyebrow: 'Événement fondateur',
    title: 'Discours fondateur',
    description: 'Les mots prononcés le 9 mai 2026 au terme du concert fondateur à Saint-Denis.',
    href: '/nous-connaitre/discours-fondateur/',
    tone: 'image',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Affiche du concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 35%',
  },
  {
    number: '03',
    eyebrow: 'Manifeste',
    title: 'Vision & missions',
    description:
      'Préserver, transmettre et faire rayonner un patrimoine musical vivant dans le monde francophone.',
    href: '/nous-connaitre/vision-missions/',
    tone: 'image',
    imagePath: '/images/basilica-stained-glass.webp',
    imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
  },
  {
    number: '04',
    eyebrow: 'Gouvernance',
    title: 'Organisation',
    description:
      'Une structure collégiale qui équilibre représentation des communautés, continuité administrative et exigence artistique.',
    href: '/nous-connaitre/organisation/',
    tone: 'dark',
  },
  {
    number: '05',
    eyebrow: 'Patrimoine mondial',
    title: 'UNESCO',
    description:
      'Le chant byzantin est inscrit depuis 2019 sur la Liste représentative du patrimoine culturel immatériel de l’humanité.',
    href: '/nous-connaitre/unesco/',
    tone: 'gold',
  },
  {
    number: '06',
    eyebrow: 'Réseau',
    title: 'Nos partenaires',
    description:
      'Les institutions, communautés et acteurs dont la collaboration avec l’association est officiellement confirmée.',
    href: '/nous-connaitre/nos-partenaires/',
    tone: 'light',
  },
  {
    number: '07',
    eyebrow: 'Transparence',
    title: 'Comptes & rapports',
    description:
      'L’espace destiné aux rapports d’activité, documents financiers et informations de gouvernance validés.',
    href: '/nous-connaitre/comptes-rapports/',
    tone: 'dark',
  },
  {
    number: '08',
    eyebrow: 'Presse',
    title: 'Ils parlent de nous',
    description:
      'Articles, reportages, dossiers et ressources destinés aux médias et aux professionnels.',
    href: '/nous-connaitre/ils-parlent-de-nous/',
    tone: 'image',
    imagePath: '/images/concert-saint-denis-2026.webp',
    imageAlt: 'Concert fondateur des Chœurs Byzantins à Saint-Denis',
    imageWidth: 1100,
    imageHeight: 1649,
    imagePosition: 'center 30%',
  },
  {
    number: '09',
    eyebrow: 'S’engager',
    title: 'Soutenir notre action ❤️',
    description:
      'Contribuer aux concerts, à l’école, aux publications et à la transmission entre les générations.',
    href: '/nous-soutenir/',
    tone: 'gold',
  },
] as const satisfies readonly AboutLandingCard[];

export const aboutPrinciples = [
  {
    number: '01',
    title: 'Une œuvre collégiale',
    description:
      'Les communautés, les chefs de chœur et les membres participent à une gouvernance fondée sur l’écoute et la responsabilité partagée.',
  },
  {
    number: '02',
    title: 'Une transmission vivante',
    description:
      'Le patrimoine n’est pas présenté comme une pièce de musée : il est pratiqué, enseigné et porté par des voix contemporaines.',
  },
  {
    number: '03',
    title: 'Une exigence artistique',
    description:
      'Concerts, formations et publications sont pensés avec le même souci de fidélité, de précision et de beauté.',
  },
] as const satisfies readonly AboutPrinciple[];

const articleSummaries = {
  'nous-connaitre/notre-histoire': {
    title: 'Notre histoire',
    description: 'D’une paroisse de Bondy à la Basilique cathédrale Saint-Denis.',
    href: '/nous-connaitre/notre-histoire/',
  },
  'nous-connaitre/vision-missions': {
    title: 'Vision & missions',
    description: 'Préserver, former et faire rayonner les traditions byzantines.',
    href: '/nous-connaitre/vision-missions/',
  },
  'nous-connaitre/organisation': {
    title: 'Organisation',
    description: 'Comprendre la gouvernance collégiale et artistique de l’association.',
    href: '/nous-connaitre/organisation/',
  },
  'nous-connaitre/discours-fondateur': {
    title: 'Discours fondateur',
    description: 'Relire les mots prononcés au terme du concert du 9 mai 2026.',
    href: '/nous-connaitre/discours-fondateur/',
  },
  'nous-connaitre/unesco': {
    title: 'UNESCO',
    description:
      'Comprendre l’inscription du chant byzantin au patrimoine culturel immatériel de l’humanité.',
    href: '/nous-connaitre/unesco/',
  },
  'nous-connaitre/le-chant-byzantin': {
    title: 'Le chant byzantin',
    description: 'Un article de référence signé par l’ethnomusicologue Jérôme Cler.',
    href: '/nous-connaitre/le-chant-byzantin/',
  },
  'nous-connaitre/comptes-rapports': {
    title: 'Comptes & rapports',
    description: 'La démarche de transparence et les documents appelés à être publiés.',
    href: '/nous-connaitre/comptes-rapports/',
  },
} as const satisfies Record<AboutArticleSlug, AboutRelatedItem>;

const aboutPagePresentation = {
  'nous-connaitre/notre-histoire': {
    variant: 'default',
    heroImagePath: '/images/basilica-hero.webp',
    heroImageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    heroImageWidth: 2200,
    heroImageHeight: 1650,
    heroImagePosition: 'center 35%',
    relatedSlugs: [
      'nous-connaitre/vision-missions',
      'nous-connaitre/discours-fondateur',
      'nous-connaitre/unesco',
    ],
  },
  'nous-connaitre/vision-missions': {
    variant: 'default',
    heroImagePath: '/images/basilica-stained-glass.webp',
    heroImageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis baignés de lumière',
    heroImageWidth: 1600,
    heroImageHeight: 1200,
    heroImagePosition: 'center',
    relatedSlugs: [
      'nous-connaitre/notre-histoire',
      'nous-connaitre/organisation',
      'nous-connaitre/unesco',
    ],
  },
  'nous-connaitre/organisation': {
    variant: 'governance',
    heroImagePath: '/images/basilica-hero.webp',
    heroImageAlt: 'Voûtes et architecture de la Basilique cathédrale Saint-Denis',
    heroImageWidth: 2200,
    heroImageHeight: 1650,
    heroImagePosition: 'center 48%',
    relatedSlugs: [
      'nous-connaitre/vision-missions',
      'nous-connaitre/comptes-rapports',
      'nous-connaitre/notre-histoire',
    ],
  },
  'nous-connaitre/discours-fondateur': {
    variant: 'speech',
    heroImagePath: '/images/concert-saint-denis-2026.webp',
    heroImageAlt: 'Affiche du concert fondateur des Chœurs Byzantins du 9 mai 2026',
    heroImageWidth: 1100,
    heroImageHeight: 1649,
    heroImagePosition: 'center 30%',
    relatedSlugs: [
      'nous-connaitre/notre-histoire',
      'nous-connaitre/vision-missions',
      'nous-connaitre/unesco',
    ],
  },
  'nous-connaitre/unesco': {
    variant: 'academic',
    heroImagePath: '/images/basilica-rose-window.webp',
    heroImageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
    heroImageWidth: 1600,
    heroImageHeight: 1200,
    heroImagePosition: 'center',
    relatedSlugs: [
      'nous-connaitre/le-chant-byzantin',
      'nous-connaitre/vision-missions',
      'nous-connaitre/notre-histoire',
    ],
  },
  'nous-connaitre/le-chant-byzantin': {
    variant: 'academic',
    heroImagePath: '/images/basilica-rose-window.webp',
    heroImageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
    heroImageWidth: 1600,
    heroImageHeight: 1200,
    heroImagePosition: 'center',
    relatedSlugs: [
      'nous-connaitre/unesco',
      'nous-connaitre/vision-missions',
      'nous-connaitre/notre-histoire',
    ],
  },
  'nous-connaitre/comptes-rapports': {
    variant: 'transparency',
    heroImagePath: '/images/basilica-stained-glass.webp',
    heroImageAlt: 'Détail des vitraux de la Basilique cathédrale Saint-Denis',
    heroImageWidth: 1600,
    heroImageHeight: 1200,
    heroImagePosition: 'center 42%',
    relatedSlugs: [
      'nous-connaitre/organisation',
      'nous-connaitre/vision-missions',
      'nous-connaitre/notre-histoire',
    ],
  },
} as const satisfies Record<AboutArticleSlug, AboutPagePresentation>;

export function isAboutArticleSlug(value: string): value is AboutArticleSlug {
  return value in aboutPagePresentation;
}

export function getAboutPagePresentation(slug: string): AboutPagePresentation | undefined {
  return isAboutArticleSlug(slug) ? aboutPagePresentation[slug] : undefined;
}

export function getRelatedAboutItems(slug: string): readonly AboutRelatedItem[] {
  const presentation = getAboutPagePresentation(slug);

  if (presentation === undefined) {
    return [];
  }

  return presentation.relatedSlugs.map((relatedSlug) => articleSummaries[relatedSlug]);
}
