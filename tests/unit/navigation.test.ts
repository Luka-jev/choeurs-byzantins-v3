import { describe, expect, it } from 'vitest';

import {
  footerNavigationGroups,
  primaryNavigation,
  primaryNavigationSections,
  utilityNavigation,
} from '../../src/config/navigation';

describe('navigation', () => {
  it('exposes the five approved primary sections', () => {
    expect(primaryNavigation.map((item) => item.label)).toEqual([
      'Nous connaître',
      'Activités liturgiques',
      'Événements',
      'École des Chœurs Byzantins',
      'Nous soutenir',
    ]);
  });

  it('provides a populated mega-menu for every section', () => {
    expect(primaryNavigationSections).toHaveLength(5);

    for (const section of primaryNavigationSections) {
      expect(section.children.length).toBeGreaterThan(0);
      expect(section.href.startsWith('/')).toBe(true);
    }
  });

  it('keeps press and donation in the utility navigation', () => {
    expect(utilityNavigation).toEqual([
      {
        label: 'Ils parlent de nous',
        href: '/nous-connaitre/ils-parlent-de-nous/',
      },
      {
        label: 'Faire un don',
        href: '/nous-soutenir/faire-un-don/',
      },
    ]);
  });

  it('does not expose duplicate footer URLs', () => {
    const hrefs = footerNavigationGroups.flatMap((group) => group.items.map((item) => item.href));

    expect(new Set(hrefs).size).toBe(hrefs.length);
  });
});
