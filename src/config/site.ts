import { DEFAULT_LOCALE } from './locales';

export const socialPlatformIds = ['instagram', 'tiktok', 'facebook'] as const;

export type SocialPlatformId = (typeof socialPlatformIds)[number];

export interface SocialLink {
  readonly id: SocialPlatformId;
  readonly label: string;
  readonly href: `https://${string}`;
  readonly handle?: string;
}

export const siteConfig = {
  name: 'Chœurs Byzantins',
  shortName: 'Chœurs Byzantins',
  tagline: 'Un conservatoire vivant des traditions byzantines',
  motto: 'La Voix des origines',
  defaultTitle: 'Chœurs Byzantins — Un conservatoire vivant des traditions byzantines',
  defaultDescription:
    'Nous réunissons, pratiquons et transmettons les grandes traditions vivantes du chant byzantin orthodoxe dans le monde francophone.',
  titleSeparator: ' — ',
  defaultLocale: DEFAULT_LOCALE,

  contact: {
    email: 'ison@choeursbyzantins.fr',
    emailHref: 'mailto:ison@choeursbyzantins.fr',
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/choeurs_byzantins',
      handle: '@choeurs_byzantins',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      href: 'https://www.tiktok.com/@choeurs_byzantins',
      handle: '@choeurs_byzantins',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/people/Assembl%C3%A9e-Des-Choeurs-Byzantins/61577650746273/',
    },
  ] satisfies readonly SocialLink[],
} as const;

export type SiteConfig = typeof siteConfig;
