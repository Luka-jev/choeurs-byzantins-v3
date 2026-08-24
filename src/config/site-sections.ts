import { frenchRoutes } from '../i18n/routes';

export type PublicationState = 'published' | 'placeholder';

export type SiteSectionId = 'about' | 'liturgical' | 'events' | 'school' | 'support';

export interface SiteNavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly description: string;
  readonly status: PublicationState;
}

export interface SiteNavigationSection {
  readonly id: SiteSectionId;
  readonly label: string;
  readonly href: string;
  readonly eyebrow: string;
  readonly description: string;
  readonly status: PublicationState;
  readonly children: readonly SiteNavigationItem[];
  readonly featuredLink?: SiteNavigationItem;
}

export const siteSections = [
  {
    id: 'about',
    label: 'Nous connaître',
    href: frenchRoutes.aboutIndex,
    eyebrow: 'Institution',
    description:
      'Découvrir l’histoire, la vision, la gouvernance et les engagements des Chœurs Byzantins.',
    status: 'published',
    children: [
      {
        id: 'about-history',
        label: 'Notre histoire',
        href: frenchRoutes.aboutHistory,
        description: 'De Bondy à la Basilique cathédrale Saint-Denis.',
        status: 'published',
      },
      {
        id: 'about-founder-speech',
        label: 'Discours fondateur',
        href: frenchRoutes.aboutFounderSpeech,
        description: 'Les mots prononcés au terme du concert fondateur.',
        status: 'published',
      },
      {
        id: 'about-vision',
        label: 'Vision & missions',
        href: frenchRoutes.aboutVision,
        description: 'Préserver, former et faire rayonner.',
        status: 'published',
      },
      {
        id: 'about-organization',
        label: 'Organisation',
        href: frenchRoutes.aboutOrganization,
        description: 'La gouvernance collégiale et artistique.',
        status: 'published',
      },
      {
        id: 'about-unesco',
        label: 'UNESCO',
        href: frenchRoutes.aboutUnesco,
        description: 'Le chant byzantin au patrimoine culturel immatériel de l’humanité.',
        status: 'published',
      },
      {
        id: 'about-partners',
        label: 'Nos partenaires',
        href: frenchRoutes.aboutPartners,
        description: 'Les institutions et communautés dont le partenariat est confirmé.',
        status: 'published',
      },
      {
        id: 'about-research',
        label: 'Recherche & Patrimoine',
        href: frenchRoutes.aboutResearch,
        description: 'Nos travaux et études sur le chant byzantin.',
        status: 'published',
      },
      {
        id: 'about-publications',
        label: 'Publications',
        href: frenchRoutes.aboutPublications,
        description: 'Nos ouvrages, partitions et ressources éditoriales.',
        status: 'published',
      },
      {
        id: 'about-accounts',
        label: 'Comptes & rapports',
        href: frenchRoutes.aboutAccounts,
        description: 'Les documents validés et la démarche de transparence.',
        status: 'published',
      },
      {
        id: 'about-press',
        label: 'Ils parlent de nous',
        href: frenchRoutes.aboutPress,
        description: 'Presse, médias et ressources professionnelles.',
        status: 'published',
      },
      {
        id: 'about-contact-pro',
        label: 'Contact Pro',
        href: frenchRoutes.aboutContactPro,
        description: 'Espace dédié aux requêtes professionnelles et institutionnelles.',
        status: 'published',
      },
    ],
    featuredLink: {
      id: 'about-support',
      label: 'Soutenir notre action ❤️',
      href: frenchRoutes.supportIndex,
      description: 'Contribuer à la transmission, aux concerts et aux projets de l’association.',
      status: 'published',
    },
  },
  {
    id: 'liturgical',
    label: 'Activités liturgiques',
    href: frenchRoutes.liturgicalIndex,
    eyebrow: 'Chorales & vie liturgique',
    description:
      'Rencontrer les traditions, les communautés et les voix qui font vivre le chant byzantin.',
    status: 'published',
    children: [
      {
        id: 'liturgical-patron',
        label: 'Saint Jean Koukouzèle',
        href: frenchRoutes.liturgicalPatron,
        description: 'Le saint patron de l’association.',
        status: 'published',
      },
      {
        id: 'liturgical-greek',
        label: 'Chorale grecque',
        href: frenchRoutes.liturgicalGreekChoir,
        description: 'La tradition grecque à la Cathédrale Saint-Stéphane.',
        status: 'published',
      },
      {
        id: 'liturgical-bulgarian',
        label: 'Chorale bulgare',
        href: frenchRoutes.liturgicalBulgarianChoir,
        description: 'La tradition bulgare.',
        status: 'published',
      },
      {
        id: 'liturgical-antiochian',
        label: 'Chorale antiochienne',
        href: frenchRoutes.liturgicalAntiochianChoir,
        description: 'Une transmission intergénérationnelle.',
        status: 'published',
      },
      {
        id: 'liturgical-romanian',
        label: 'Chorale roumaine',
        href: frenchRoutes.liturgicalRomanianChoir,
        description: 'La tradition roumaine en région parisienne.',
        status: 'published',
      },
      {
        id: 'liturgical-serbian',
        label: 'Chorale serbe',
        href: frenchRoutes.liturgicalSerbianChoir,
        description: 'Une histoire née dans la paroisse de Bondy.',
        status: 'published',
      },
      {
        id: 'liturgical-join',
        label: 'Rejoindre une chorale',
        href: frenchRoutes.liturgicalJoin,
        description: 'Pratiquer, apprendre et transmettre avec une chorale.',
        status: 'placeholder',
      },
    ],
  },
  {
    id: 'events',
    label: 'Événements',
    href: frenchRoutes.eventsIndex,
    eyebrow: 'Agenda & rencontres',
    description: 'Concerts, festivals, résidences artistiques, conférences et rencontres.',
    status: 'published',
    children: [
      {
        id: 'events-concerts',
        label: 'Concerts',
        href: frenchRoutes.eventsConcerts,
        description: 'Les grands rendez-vous chorals de l’association.',
        status: 'published',
      },
      {
        id: 'events-festivals',
        label: 'Festivals byzantins',
        href: frenchRoutes.eventsFestivals,
        description: 'Des rencontres artistiques à l’échelle internationale.',
        status: 'published',
      },
      {
        id: 'events-residencies',
        label: 'Résidences artistiques',
        href: frenchRoutes.eventsResidencies,
        description: 'Créer, travailler et transmettre dans la durée.',
        status: 'placeholder',
      },
      {
        id: 'events-conferences',
        label: 'Conférences & rencontres',
        href: frenchRoutes.eventsConferences,
        description: 'Faire dialoguer artistes, chercheurs et publics.',
        status: 'placeholder',
      },
    ],
  },
  {
    id: 'school',
    label: 'École des Chœurs Byzantins',
    href: frenchRoutes.schoolIndex,
    eyebrow: 'Formation francophone',
    description:
      'Une école structurée autour d’un socle commun, de spécialisations linguistiques et de cycles pédagogiques.',
    status: 'published',
    children: [
      {
        id: 'school-presentation',
        label: 'Présentation de l’école',
        href: frenchRoutes.schoolPresentation,
        description: 'La vision pédagogique et le projet de transmission.',
        status: 'published',
      },
      {
        id: 'school-training-path',
        label: 'Parcours de formation',
        href: frenchRoutes.schoolTrainingPath,
        description: 'L’architecture générale de l’apprentissage.',
        status: 'placeholder',
      },
      {
        id: 'school-common-core',
        label: 'Socle commun',
        href: frenchRoutes.schoolCommonCore,
        description: 'Les bases musicales, liturgiques et vocales.',
        status: 'placeholder',
      },
      {
        id: 'school-specializations',
        label: 'Spécialisations — langues',
        href: frenchRoutes.schoolSpecializations,
        description: 'Approfondir les traditions et leurs langues.',
        status: 'placeholder',
      },
      {
        id: 'school-cycles',
        label: 'Cycles pédagogiques',
        href: frenchRoutes.schoolCycles,
        description: 'Progresser selon un parcours structuré.',
        status: 'placeholder',
      },
      {
        id: 'school-certifications',
        label: 'Certifications',
        href: frenchRoutes.schoolCertifications,
        description: 'Les dispositifs validés seront présentés avec leur cadre officiel.',
        status: 'placeholder',
      },
      {
        id: 'school-masterclasses',
        label: 'Stages & masterclasses',
        href: frenchRoutes.schoolMasterclasses,
        description: 'Des temps intensifs avec des spécialistes.',
        status: 'placeholder',
      },
      {
        id: 'school-youth',
        label: 'Pôle jeunesse',
        href: frenchRoutes.schoolYouth,
        description: 'Transmettre aux enfants et aux jeunes chanteurs.',
        status: 'placeholder',
      },
      {
        id: 'school-testimonials',
        label: 'Témoignages',
        href: frenchRoutes.schoolTestimonials,
        description: 'Paroles d’élèves, de familles et d’intervenants.',
        status: 'placeholder',
      },
    ],
  },
  {
    id: 'support',
    label: 'Nous soutenir',
    href: frenchRoutes.supportIndex,
    eyebrow: 'S’engager',
    description: 'Faire un don, devenir mécène ou partenaire, adhérer et participer bénévolement.',
    status: 'published',
    children: [
      {
        id: 'support-donate',
        label: 'Faire un don',
        href: frenchRoutes.supportDonate,
        description: 'Soutenir directement les projets de transmission.',
        status: 'published',
      },
      {
        id: 'support-patron',
        label: 'Devenir mécène',
        href: frenchRoutes.supportPatron,
        description: 'Accompagner durablement une œuvre culturelle.',
        status: 'placeholder',
      },
      {
        id: 'support-partner',
        label: 'Devenir partenaire',
        href: frenchRoutes.supportPartner,
        description: 'Construire une collaboration institutionnelle.',
        status: 'placeholder',
      },
      {
        id: 'support-member',
        label: 'Adhérer',
        href: frenchRoutes.supportJoin,
        description: 'Rejoindre la vie associative.',
        status: 'published',
      },
      {
        id: 'support-volunteer',
        label: 'Devenir bénévole',
        href: frenchRoutes.supportVolunteer,
        description: 'Mettre ses compétences et son temps au service du projet.',
        status: 'placeholder',
      },
    ],
  },
] as const satisfies readonly SiteNavigationSection[];
