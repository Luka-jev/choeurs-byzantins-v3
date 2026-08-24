import { describe, expect, it } from 'vitest';

import {
  choirProfileSlugs,
  getChoirProfile,
  getRelatedChoirProfiles,
  liturgicalLandingCards,
} from '../../src/config/liturgical-pages';

describe('liturgical pages configuration', () => {
  it('exposes the patron, five choirs and the join page', () => {
    expect(liturgicalLandingCards).toHaveLength(7);

    const hrefs = liturgicalLandingCards.map((card) => card.href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('defines a complete profile for every choir', () => {
    expect(choirProfileSlugs).toHaveLength(5);

    for (const slug of choirProfileSlugs) {
      const profile = getChoirProfile(slug);

      expect(profile).toBeDefined();
      expect(profile?.facts).toHaveLength(4);
      expect(profile?.relatedSlugs).toHaveLength(3);
    }
  });

  it('never recommends the current choir', () => {
    const slug = 'activites-liturgiques/chorale-grecque';
    const related = getRelatedChoirProfiles(slug);

    expect(related.some((profile) => profile.slug === slug)).toBe(false);
  });

  it('publishes the Bulgarian choir from its validated content', () => {
    const profile = getChoirProfile('activites-liturgiques/chorale-bulgare');

    expect(profile?.facts[0]?.value).toBe('3 à 4 chantres bénévoles');
  });
});
