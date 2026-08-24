import { describe, expect, it } from 'vitest';

import {
  getSchoolPageProfile,
  schoolInstitutions,
  schoolLandingCards,
  schoolPresentationProfile,
} from '../../src/config/school-pages';

describe('school pages configuration', () => {
  it('exposes all approved school entries without duplicate routes', () => {
    expect(schoolLandingCards).toHaveLength(9);

    const hrefs = schoolLandingCards.map((card) => card.href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it('publishes a complete presentation profile', () => {
    const profile = getSchoolPageProfile('ecole/presentation');

    expect(profile).toEqual(schoolPresentationProfile);
    expect(profile?.facts).toHaveLength(4);
    expect(profile?.relatedItems).toHaveLength(3);
  });

  it('identifies the three institutional poles', () => {
    expect(schoolInstitutions).toHaveLength(3);
    expect(schoolInstitutions[0]?.name).toBe('Institut Orthodoxe Saint-Serge');
  });
});
