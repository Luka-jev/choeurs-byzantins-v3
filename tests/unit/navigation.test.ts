import { describe, expect, it } from 'vitest';

import { getPrimaryNavigation, primaryNavigation } from '../../src/config/navigation';

describe('primary navigation', () => {
  it('contains the nine product sections in their specified order', () => {
    expect(primaryNavigation.map(({ label }) => label)).toEqual([
      'Nous connaître',
      'Académie',
      'Formations',
      'Activités liturgiques',
      'Festival & événements',
      'Recherche & publications',
      'Partenaires',
      'Soutenir',
      'Presse & contact professionnel',
    ]);
  });

  it('uses unique internal section routes', () => {
    expect(new Set(primaryNavigation.map(({ id }) => id)).size).toBe(9);
    expect(new Set(primaryNavigation.map(({ href }) => href)).size).toBe(9);

    for (const item of primaryNavigation) {
      expect(item.href).toMatch(/^\/.+\/$/);
    }
  });

  it('returns no navigation for a disabled locale', () => {
    expect(getPrimaryNavigation('en')).toEqual([]);
  });
});
