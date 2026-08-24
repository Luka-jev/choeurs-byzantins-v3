import { legalNavigation, siteSections, type NavigationItem } from './navigation';
import type { SiteNavigationItem, SiteNavigationSection } from './site-sections';

export interface PlaceholderPage {
  readonly pathname: string;
  readonly title: string;
  readonly description: string;
  readonly sectionLabel: string;
}

function fromNavigationItem(
  item: SiteNavigationItem,
  section: SiteNavigationSection,
): PlaceholderPage {
  return {
    pathname: item.href,
    title: item.label,
    description: item.description,
    sectionLabel: section.label,
  };
}

function fromSection(section: SiteNavigationSection): PlaceholderPage {
  return {
    pathname: section.href,
    title: section.label,
    description: section.description,
    sectionLabel: 'Section en préparation',
  };
}

function fromLegalItem(item: NavigationItem): PlaceholderPage {
  return {
    pathname: item.href,
    title: item.label,
    description: 'Cette information sera publiée après validation de son contenu officiel.',
    sectionLabel: 'Information en préparation',
  };
}

/*
 * `siteSections` est déclaré avec `as const`, ce qui conserve les valeurs
 * littérales exactes de chaque statut. Comme toutes les sections principales
 * sont désormais publiées, TypeScript déduisait ici uniquement
 * `status: "published"` et considérait la comparaison avec "placeholder"
 * comme impossible.
 *
 * Cette annotation élargit volontairement le tableau vers son contrat public.
 * Le générateur continue ainsi de fonctionner lorsqu’une section principale
 * repasse temporairement en préparation.
 */
const navigationSections: readonly SiteNavigationSection[] = siteSections;

const sectionPlaceholders = navigationSections
  .filter((section) => section.status === 'placeholder')
  .map(fromSection);

const childPlaceholders = navigationSections.flatMap((section) =>
  section.children
    .filter((item) => item.status === 'placeholder')
    .map((item) => fromNavigationItem(item, section)),
);

const legalPlaceholders = legalNavigation.map(fromLegalItem);

const placeholdersByPath = new Map<string, PlaceholderPage>();

for (const page of [...sectionPlaceholders, ...childPlaceholders, ...legalPlaceholders]) {
  placeholdersByPath.set(page.pathname, page);
}

export const placeholderPages = [...placeholdersByPath.values()] as readonly PlaceholderPage[];
