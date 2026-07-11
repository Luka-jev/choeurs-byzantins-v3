import {
  aboutNavigation,
  legalNavigation,
  primaryNavigation,
  type NavigationItem,
} from './navigation';

export interface PlaceholderPage {
  readonly pathname: string;
  readonly title: string;
  readonly description: string;
  readonly sectionLabel: string;
}

function toPlaceholder(item: NavigationItem, sectionLabel: string): PlaceholderPage {
  return {
    pathname: item.href,
    title: item.label,
    description: 'Cette page sera publiée après validation de ses contenus officiels.',
    sectionLabel,
  };
}

const primaryPlaceholders = primaryNavigation.map((item) =>
  toPlaceholder(item, 'Section en préparation'),
);

const aboutPlaceholders = aboutNavigation
  .slice(1)
  .map((item) => toPlaceholder(item, 'Nous connaître'));

const legalPlaceholders = legalNavigation.map((item) =>
  toPlaceholder(item, 'Information en préparation'),
);

export const placeholderPages = [
  ...primaryPlaceholders,
  ...aboutPlaceholders,
  ...legalPlaceholders,
] as const satisfies readonly PlaceholderPage[];
