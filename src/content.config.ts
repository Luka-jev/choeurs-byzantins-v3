import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localeSchema = z.enum(['fr', 'en', 'el', 'bg', 'ro', 'ar', 'sr', 'ru', 'ka']);

const editorialStatusSchema = z.enum(['draft', 'review', 'published']);

const sectionSchema = z.enum([
  'nous-connaitre',
  'academie',
  'formations',
  'activites-liturgiques',
  'evenements',
  'recherche-publications',
  'partenaires',
  'soutenir',
  'presse-contact',
  'legal',
]);

const seoSchema = z
  .object({
    title: z.string().trim().min(1).optional(),
    description: z.string().trim().min(1).optional(),
    image: reference('media').optional(),
    imageAlt: z.string().trim().min(1).optional(),
    noIndex: z.boolean().default(false),
  })
  .strict();

const commonFields = {
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  locale: localeSchema,
  translationKey: z.string().trim().min(1),
  slug: z.string().trim().min(1),
  status: editorialStatusSchema,
  eyebrow: z.string().trim().min(1).optional(),
  heroImage: reference('media').optional(),
  heroAlt: z.string().trim().min(1).optional(),
  publishedAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  lastReviewedAt: z.coerce.date().optional(),
  authors: z.array(reference('people')).default([]),
  featured: z.boolean().default(false),
  navigationOrder: z.number().int().nonnegative().optional(),
  editorialNotes: z.array(z.string().trim().min(1)).default([]),
  sourceDocument: z.string().trim().min(1).optional(),
  seo: seoSchema.optional(),
} as const;

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      section: sectionSchema,
    })
    .strict(),
});

const choirFactSchema = z
  .object({
    label: z.string().trim().min(1),
    value: z.string().trim().min(1),
  })
  .strict();

const choirs = defineCollection({
  loader: glob({ base: './src/content/choirs', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      section: z.literal('activites-liturgiques'),
      tradition: z.enum(['bulgarian', 'greek', 'antiochian', 'romanian', 'serbian']),
      fullName: z.string().trim().min(1),
      community: z.string().trim().min(1).optional(),
      parish: z.string().trim().min(1).optional(),
      location: z.string().trim().min(1).optional(),
      leaderIds: z.array(reference('people')).default([]),
      memberCountText: z.string().trim().min(1).optional(),
      languages: z.array(z.string().trim().min(1)).default([]),
      practiceSchedule: z.string().trim().min(1).optional(),
      contactUrl: z.url().optional(),
      facts: z.array(choirFactSchema).default([]),
      gallery: z.array(reference('media')).default([]),
      audio: z.array(reference('media')).default([]),
      video: z.array(reference('media')).default([]),
      isContentComplete: z.boolean(),
    })
    .strict()
    .superRefine((choir, context) => {
      if (choir.status === 'published' && !choir.isContentComplete) {
        context.addIssue({
          code: 'custom',
          message: 'Une chorale publiée doit avoir un contenu complet.',
          path: ['isContentComplete'],
        });
      }
    }),
});

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      section: z.literal('evenements'),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      venue: z.string().trim().min(1),
      address: z.string().trim().min(1),
      city: z.string().trim().min(1),
      country: z.string().trim().min(1),
      admission: z.string().trim().min(1),
      ticketUrl: z.url().optional(),
      featuredImage: reference('media'),
      poster: reference('media').optional(),
      choirKeys: z.array(reference('choirs')).default([]),
      eventStatus: z.enum(['scheduled', 'postponed', 'cancelled', 'completed']),
      gallery: z.array(reference('media')).default([]),
      programme: z.array(z.string().trim().min(1)).optional(),
    })
    .strict()
    .superRefine((event, context) => {
      if (event.endDate && event.endDate < event.startDate) {
        context.addIssue({
          code: 'custom',
          message: 'La date de fin doit être postérieure à la date de début.',
          path: ['endDate'],
        });
      }
    }),
});

const personLinkSchema = z
  .object({
    label: z.string().trim().min(1),
    url: z.url(),
  })
  .strict();

const people = defineCollection({
  loader: glob({ base: './src/content/people', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      name: z.string().trim().min(1),
      role: z.string().trim().min(1).optional(),
      biography: z.string().trim().min(1).optional(),
      image: reference('media').optional(),
      imageAlt: z.string().trim().min(1).optional(),
      links: z.array(personLinkSchema).default([]),
    })
    .strict(),
});

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      section: z.literal('recherche-publications'),
      publicationType: z.enum([
        'article',
        'book',
        'paper',
        'score',
        'recording',
        'educational-resource',
      ]),
      authorNames: z.array(z.string().trim().min(1)).default([]),
      publicationDate: z.coerce.date().optional(),
      summary: z.string().trim().min(1),
      file: reference('media').optional(),
      externalUrl: z.url().optional(),
      themes: z.array(z.string().trim().min(1)).default([]),
    })
    .strict(),
});

const partners = defineCollection({
  loader: glob({ base: './src/content/partners', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      section: z.literal('partenaires'),
      name: z.string().trim().min(1),
      partnerType: z.enum(['academic', 'cultural', 'institutional', 'community', 'patron']),
      partnerStatus: z.enum(['confirmed', 'prospective', 'historic']),
      logo: reference('media').optional(),
      website: z.url().optional(),
    })
    .strict()
    .superRefine((partner, context) => {
      if (partner.status === 'published' && partner.partnerStatus === 'prospective') {
        context.addIssue({
          code: 'custom',
          message: 'Un partenaire prospectif ne peut pas être publié comme partenaire actuel.',
          path: ['status'],
        });
      }
    }),
});

const reports = defineCollection({
  loader: glob({ base: './src/content/reports', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      year: z.number().int().min(1900),
      reportType: z.enum(['activity', 'financial', 'annual', 'other']),
      file: reference('media').optional(),
      summary: z.string().trim().min(1),
    })
    .strict()
    .superRefine((report, context) => {
      if (report.status === 'published' && !report.file) {
        context.addIssue({
          code: 'custom',
          message: 'Un rapport publié doit référencer un fichier.',
          path: ['file'],
        });
      }
    }),
});

const media = defineCollection({
  loader: glob({ base: './src/content/media', pattern: '**/*.md' }),
  schema: z
    .object({
      ...commonFields,
      mediaType: z.enum(['image', 'audio', 'video', 'document']),
      asset: z.string().trim().min(1),
      alt: z.string().trim().min(1).optional(),
      decorative: z.boolean().default(false),
      caption: z.string().trim().min(1).optional(),
      credit: z.string().trim().min(1),
      creditUrl: z.url().optional(),
      sourceUrl: z.url().optional(),
      license: z.string().trim().min(1),
      rightsStatus: z.enum(['pending', 'cleared', 'restricted']),
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
      focalPoint: z
        .object({
          x: z.number().min(0).max(1),
          y: z.number().min(0).max(1),
        })
        .strict()
        .optional(),
    })
    .strict()
    .superRefine((item, context) => {
      if (item.status === 'published' && item.rightsStatus !== 'cleared') {
        context.addIssue({
          code: 'custom',
          message: 'Un média publié doit disposer de droits validés.',
          path: ['rightsStatus'],
        });
      }

      if (item.mediaType === 'image' && !item.decorative && !item.alt) {
        context.addIssue({
          code: 'custom',
          message: 'Une image informative doit avoir un texte alternatif.',
          path: ['alt'],
        });
      }
    }),
});

export const collections = {
  pages,
  choirs,
  events,
  people,
  publications,
  partners,
  reports,
  media,
};
