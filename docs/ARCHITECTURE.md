# Architecture technique

## Décision principale

Astro en sortie statique. Le site est principalement éditorial, doit être très rapide et pouvoir être hébergé sur Nginx, un CDN ou une plateforme statique.

Les formulaires, dons et newsletters passent par des adaptateurs configurables.

## Arborescence cible

```text
.
├── AGENTS.md
├── README.md
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── eslint.config.js
├── prettier.config.mjs
├── stylelint.config.mjs
├── playwright.config.ts
├── vitest.config.ts
├── .env.example
├── .gitignore
├── .editorconfig
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── site.webmanifest
│   ├── downloads/
│   └── social/
├── content-source/
│   ├── README.md
│   ├── docx/
│   └── media-originals/
├── scripts/
│   ├── import-docx.ts
│   ├── audit-content.ts
│   ├── audit-links.ts
│   └── generate-social-images.ts
├── src/
│   ├── assets/
│   │   ├── brand/
│   │   ├── images/{home,choirs,events,people,editorial}/
│   │   └── icons/
│   ├── components/
│   │   ├── AGENTS.md
│   │   ├── primitives/
│   │   ├── layout/
│   │   ├── editorial/
│   │   ├── home/
│   │   ├── choirs/
│   │   ├── events/
│   │   ├── forms/
│   │   └── seo/
│   ├── config/{site,navigation,locales,external-services}.ts
│   ├── content/
│   │   ├── AGENTS.md
│   │   ├── pages/
│   │   ├── choirs/
│   │   ├── events/
│   │   ├── people/
│   │   ├── publications/
│   │   ├── partners/
│   │   ├── reports/
│   │   └── media/
│   ├── content.config.ts
│   ├── i18n/{ui,routes,helpers}.ts
│   ├── layouts/{BaseLayout,EditorialLayout,ChoirLayout,EventLayout,ListingLayout}.astro
│   ├── lib/{content,dates,seo,urls,forms,structured-data}.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── [locale]/
│   │   ├── nous-connaitre/
│   │   ├── activites-liturgiques/
│   │   ├── evenements/
│   │   ├── academie/
│   │   ├── formations/
│   │   ├── recherche-publications/
│   │   ├── partenaires/
│   │   ├── soutenir/
│   │   └── presse-contact/
│   └── styles/{reset,tokens,global,typography,utilities,print}.css
├── tests/
│   ├── AGENTS.md
│   ├── e2e/
│   ├── fixtures/
│   └── unit/
├── docs/
├── .github/workflows/ci.yml
├── Dockerfile
├── nginx.conf
└── compose.yaml
```

## Composants de référence

### Primitives

`Button`, `Container`, `Icon`, `Picture`, `SectionHeading`, `VisuallyHidden`.

### Layout

`SiteHeader`, `UtilityBar`, `DesktopNavigation`, `MegaMenu`, `MobileNavigation`, `Breadcrumbs`, `SiteFooter`.

### Éditorial

`EditorialHero`, `RichText`, `PullQuote`, `Timeline`, `MediaFigure`, `RelatedContent`.

### Chorales

`ChoirCard`, `ChoirHero`, `ChoirFacts`, `ChoirLeader`, `ChoirMedia`.

### Événements

`EventCard`, `EventHero`, `EventFacts`, `EventArchive`.

### SEO

`SeoHead`, `StructuredData`.

## Collections

### `pages`

Champs : `title`, `description`, `locale`, `translationKey`, `slug`, `section`, `status`, `eyebrow?`, `heroImage?`, `heroAlt?`, `publishedAt?`, `updatedAt?`, `lastReviewedAt?`, `authors?`, `featured?`, `navigationOrder?`, `editorialNotes?`, `seo?`.

### `choirs`

Base commune + `tradition`, `fullName`, `community`, `parish?`, `location?`, `leaderIds`, `memberCountText?`, `languages`, `practiceSchedule?`, `contactUrl?`, `facts`, `gallery`, `audio`, `video`, `isContentComplete`.

### `events`

Base commune + `startDate`, `endDate?`, `venue`, `address`, `city`, `country`, `admission`, `ticketUrl?`, `featuredImage`, `poster?`, `choirKeys`, `eventStatus`, `featured`, `gallery?`, `programme?`.

### `people`

Nom, fonction, biographie, image, alt, liens, statut.

### `publications`

Type, auteur, date, résumé, fichier/lien, thèmes.

### `partners`

Nom, type, statut `confirmed | prospective | historic`, logo, lien, description. Seuls les `confirmed` apparaissent comme partenaires actuels.

### `reports`

Année, type, fichier, résumé, statut de publication.

## Rendu

- Les listings filtrent `status === "published"`.
- Les routes génériques utilisent `getStaticPaths`.
- Les pages sur mesure, dont l’accueil, restent explicites.
- La logique de locale est centralisée.
- Les composants reçoivent des objets validés.
- JSON-LD généré par fonctions pures testables.

## Import DOCX

Créer `scripts/import-docx.ts` avec `mammoth` en dépendance de développement.

Le script :

1. ignore `~$...` ;
2. extrait texte et images en brouillon ;
3. normalise espaces et caractères parasites ;
4. ne modifie pas les noms propres ;
5. génère `status: draft` et `sourceDocument` ;
6. produit un rapport ;
7. n’écrase pas une entrée éditée sans option explicite.

L’import ne publie jamais automatiquement.

## I18n

- Français non préfixé au lancement.
- Locales futures configurées mais désactivées.
- Contenus organisés par locale.
- `translationKey` pour relier les variantes.
- `dir="rtl"` pour arabe.
- Aucun lien vers une traduction absente.

## Hébergement

Sortie `dist/` statique.

Fournir :

- Dockerfile multi-stage ;
- Nginx avec compression, cache immuable pour assets hashés, headers raisonnables et vraie 404 ;
- instructions Cloudflare Pages facultatives ;
- aucun verrouillage plateforme.

Formulaires pilotés par configuration tant que la cible n’est pas décidée.
