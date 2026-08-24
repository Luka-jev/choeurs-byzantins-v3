import { describe, expect, it } from 'vitest';

import { siteSections } from '../../src/config/site-sections';

describe('site sections', () => {
  it('uses unique identifiers and routes', () => {
    const sectionIds = siteSections.map((section) => section.id);
    const sectionHrefs = siteSections.map((section) => section.href);

    expect(new Set(sectionIds).size).toBe(sectionIds.length);
    expect(new Set(sectionHrefs).size).toBe(sectionHrefs.length);
  });

  it('uses unique child routes across the whole tree', () => {
    const childHrefs = siteSections.flatMap((section) => section.children.map((item) => item.href));

    expect(new Set(childHrefs).size).toBe(childHrefs.length);
  });

  it('does not claim that future certifications are already published', () => {
    const school = siteSections.find((section) => section.id === 'school');

    const certifications = school?.children.find((item) => item.id === 'school-certifications');

    expect(certifications?.status).toBe('placeholder');
  });
});
