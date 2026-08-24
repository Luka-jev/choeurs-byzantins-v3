import { describe, expect, it } from 'vitest';

import {
  eventArticleSlugs,
  eventsLandingCards,
  getEventArticleProfile,
} from '../../src/config/event-pages';

describe('event pages configuration', () => {
  it('exposes the four approved event entries', () => {
    expect(eventsLandingCards).toHaveLength(4);

    const hrefs = eventsLandingCards.map((card) => card.href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('publishes complete profiles for concerts and festivals', () => {
    expect(eventArticleSlugs).toHaveLength(2);

    for (const slug of eventArticleSlugs) {
      const profile = getEventArticleProfile(slug);

      expect(profile).toBeDefined();
      expect(profile?.facts).toHaveLength(4);
      expect(profile?.relatedItems).toHaveLength(3);
    }
  });

  it('keeps international participation framed as an ambition', () => {
    const profile = getEventArticleProfile('evenements/festivals-byzantins');

    expect(profile?.summary).toContain('souhaite');
  });
});
