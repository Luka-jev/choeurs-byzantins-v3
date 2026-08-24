export type SchoolPageSlug = 'ecole/presentation';

export interface SchoolFact {
  readonly label: string;
  readonly value: string;
}

export interface SchoolInstitution {
  readonly number: string;
  readonly name: string;
  readonly role: string;
  readonly description: string;
}

export interface SchoolRelatedItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
}

export interface SchoolPageProfile {
  readonly slug: SchoolPageSlug;
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly imagePath: string;
  readonly imageAlt: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly imagePosition: string;
  readonly facts: readonly SchoolFact[];
  readonly quote: string;
  readonly relatedItems: readonly SchoolRelatedItem[];
}

export interface SchoolLandingCard {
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

export interface SchoolPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const schoolPresentationProfile = {
  slug: 'ecole/presentation',
  eyebrow: 'École des Chœurs Byzantins · Présentation',
  title: 'Présentation de l’école',
  summary:
    'Une école francophone née du concert fondateur, conçue pour réunir les traditions, structurer l’apprentissage et transmettre le chant byzantin.',
  imagePath: '/images/basilica-stained-glass.webp',
  imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis baignés de lumière',
  imageWidth: 1600,
  imageHeight: 1200,
  imagePosition: 'center',
  facts: [
    {
      label: 'Origine',
      value: 'Concert fondateur du 9 mai 2026',
    },
    {
      label: 'Lieu principal',
      value: 'Institut Orthodoxe Saint-Serge, Paris',
    },
    {
      label: 'Direction',
      value: 'Lambros Taklis',
    },
    {
      label: 'Vocation',
      value: 'Connaître, pratiquer et transmettre',
    },
  ],
  quote:
    'La voix des origines : un espace francophone où l’étude, la pratique et la transmission se répondent.',
  relatedItems: [
    {
      title: 'Parcours de formation',
      description: 'La future architecture générale de l’apprentissage et de la progression.',
      href: '/ecole/parcours-de-formation/',
    },
    {
      title: 'Le chant byzantin',
      description: 'Comprendre l’histoire, la liturgie, l’ison et le système des huit modes.',
      href: '/nous-connaitre/le-chant-byzantin/',
    },
    {
      title: 'Les chorales',
      description: 'Découvrir les traditions au sein desquelles le chant est pratiqué et transmis.',
      href: '/activites-liturgiques/',
    },
  ],
} as const satisfies SchoolPageProfile;

export const schoolLandingCards = [
  {
    number: '01',
    eyebrow: 'Fondation',
    title: 'Présentation de l’école',
    description:
      'L’origine, les institutions fédérées, la direction et la vocation de l’École des Chœurs Byzantins.',
    href: '/ecole/presentation/',
    tone: 'image',
    imagePath: '/images/basilica-stained-glass.webp',
    imageAlt: 'Vitraux de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
  },
  {
    number: '02',
    eyebrow: 'Architecture pédagogique',
    title: 'Parcours de formation',
    description:
      'La progression générale, les étapes d’apprentissage et l’accompagnement des élèves.',
    href: '/ecole/parcours-de-formation/',
    tone: 'dark',
  },
  {
    number: '03',
    eyebrow: 'Fondamentaux',
    title: 'Socle commun',
    description:
      'Les bases musicales, vocales, liturgiques et théoriques partagées par les élèves.',
    href: '/ecole/socle-commun/',
    tone: 'light',
    imagePath: '/images/basilica-rose-window.webp',
    imageAlt: 'Rosace de la Basilique cathédrale Saint-Denis',
    imageWidth: 1600,
    imageHeight: 1200,
    imagePosition: 'center',
  },
  {
    number: '04',
    eyebrow: 'Traditions & langues',
    title: 'Spécialisations',
    description:
      'Approfondir une tradition byzantine, sa langue, ses modèles et sa sensibilité liturgique.',
    href: '/ecole/specialisations/',
    tone: 'gold',
  },
  {
    number: '05',
    eyebrow: 'Progression',
    title: 'Cycles pédagogiques',
    description: 'Un parcours appelé à structurer les apprentissages dans la durée.',
    href: '/ecole/cycles-pedagogiques/',
    tone: 'light',
  },
  {
    number: '06',
    eyebrow: 'Validation',
    title: 'Certifications',
    description:
      'Les dispositifs seront présentés uniquement après validation de leur cadre officiel.',
    href: '/ecole/certifications/',
    tone: 'dark',
  },
  {
    number: '07',
    eyebrow: 'Temps intensifs',
    title: 'Stages & masterclasses',
    description: 'Des rencontres de travail approfondi avec des chefs, chantres et spécialistes.',
    href: '/ecole/stages-masterclasses/',
    tone: 'image',
    imagePath: '/images/basilica-hero.webp',
    imageAlt: 'Architecture intérieure de la Basilique cathédrale Saint-Denis',
    imageWidth: 2200,
    imageHeight: 1650,
    imagePosition: 'center 42%',
  },
  {
    number: '08',
    eyebrow: 'Transmission',
    title: 'Pôle jeunesse',
    description: 'Une pédagogie adaptée aux enfants et aux jeunes chanteurs.',
    href: '/ecole/pole-jeunesse/',
    tone: 'gold',
  },
  {
    number: '09',
    eyebrow: 'Expériences',
    title: 'Témoignages',
    description:
      'Les paroles des élèves, familles et intervenants seront publiées avec leur accord.',
    href: '/ecole/temoignages/',
    tone: 'light',
  },
] as const satisfies readonly SchoolLandingCard[];

export const schoolPrinciples = [
  {
    number: '01',
    title: 'Enseigner en français',
    description:
      'Rendre accessibles les connaissances musicales et liturgiques à un public francophone sans appauvrir la tradition.',
  },
  {
    number: '02',
    title: 'Réunir les traditions',
    description:
      'Créer un lieu commun pour les chanteurs issus des différentes communautés byzantines présentes en France.',
  },
  {
    number: '03',
    title: 'Transmettre avec exigence',
    description:
      'Associer apprentissage théorique, pratique vocale et standards artistiques élevés au service des générations futures.',
  },
] as const satisfies readonly SchoolPrinciple[];

export const schoolInstitutions = [
  {
    number: '01',
    name: 'Institut Orthodoxe Saint-Serge',
    role: 'Lieu principal d’apprentissage',
    description:
      'L’Institut constitue l’ancrage principal de l’École. L’enseignement théorique des neumes y rassemble les chantres des différentes traditions.',
  },
  {
    number: '02',
    name: 'Centre Dumitru Stăniloae',
    role: 'Pôle orthodoxe roumain',
    description:
      'Le projet associe ce centre à la dynamique fédératrice de l’École avec la bénédiction mentionnée dans le document officiel.',
  },
  {
    number: '03',
    name: 'Métropole grecque-orthodoxe de France',
    role: 'Pôle orthodoxe grec',
    description:
      'La Métropole participe au rassemblement des principaux pôles de formation du chant byzantin en Île-de-France.',
  },
] as const satisfies readonly SchoolInstitution[];

export function getSchoolPageProfile(slug: string): SchoolPageProfile | undefined {
  return slug === schoolPresentationProfile.slug ? schoolPresentationProfile : undefined;
}
