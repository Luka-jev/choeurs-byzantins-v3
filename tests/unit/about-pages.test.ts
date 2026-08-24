import { describe, expect, it } from 'vitest';

import {
  aboutLandingCards,
  aboutPublishedArticleSlugs,
  getAboutPagePresentation,
  getRelatedAboutItems,
} from '../../src/config/about-pages';

describe('about pages configuration', () => {
  it('exposes nine unique landing cards', () => {
    const hrefs = aboutLandingCards.map((card) => card.href);

    expect(aboutLandingCards).toHaveLength(9);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('defines a presentation for every published article page', () => {
    for (const slug of aboutPublishedArticleSlugs) {
      expect(getAboutPagePresentation(slug)).toBeDefined();
    }
  });

  it('never recommends the current page as related content', () => {
    const slug = 'nous-connaitre/vision-missions';
    const related = getRelatedAboutItems(slug);

    expect(related).toHaveLength(3);
    expect(related.some((item) => item.href.replace(/^\/+|\/+$/g, '') === slug)).toBe(false);
  });

  it('links the UNESCO card to the internal editorial page', () => {
    const unescoCard = aboutLandingCards.find((card) => card.title === 'UNESCO');

    expect(unescoCard?.href).toBe('/nous-connaitre/unesco/');
  });
});
