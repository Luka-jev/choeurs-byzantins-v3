# ADR 0001 — Fondation Astro statique

- Statut : accepté
- Date : 11 juillet 2026
- Portée : architecture, internationalisation, SEO et déploiement

## Contexte

Le site est principalement éditorial. Il doit être rapide, accessible, maintenable et déployable sur Nginx, un CDN ou une plateforme statique sans verrouillage fournisseur.

Au début de l’audit, le dépôt ne contenait aucun manifeste Node, lockfile, code Astro, test ou CI. Node.js et pnpm étaient également absents du `PATH`. Cette absence initiale explique qu’aucune validation Astro n’ait pu être exécutée avant le scaffold.

Le français est la seule langue prête pour le lancement. L’architecture doit néanmoins éviter une migration ultérieure coûteuse lorsque des traductions officielles seront disponibles.

## Décision

### Runtime et gestion des paquets

Le projet cible :

- Astro 7 ;
- Node.js 24 ;
- pnpm 11 ;
- TypeScript avec la configuration Astro la plus stricte disponible, complétée si nécessaire pour atteindre le niveau `strictest` attendu.

Les versions sont explicites dans `package.json` et verrouillées dans `pnpm-lock.yaml`. La CI utilise une installation figée.

### Mode de rendu

Astro produit une sortie statique dans `dist/`.

- Les pages publiées sont générées à la construction.
- Les listings filtrent les contenus non publiés.
- Les pages sur mesure, notamment l’accueil, restent explicites.
- Les formulaires, dons et newsletters passent par des adaptateurs externes configurés.
- L’absence de configuration ne produit jamais de faux succès.

Aucun framework client global n’est ajouté. Le JavaScript navigateur reste natif et limité aux interactions qui ne peuvent pas être réalisées correctement en HTML et CSS seuls.

### Organisation du code

L’arborescence suit `docs/ARCHITECTURE.md` :

- contenus dans Astro Content Collections ;
- navigation, locales, site et services externes dans `src/config/` ;
- logique de locale dans `src/i18n/` ;
- fonctions pures de SEO, URL et données structurées dans `src/lib/` ;
- composants visuels indépendants des routes métier ;
- pages minces ;
- CSS natif séparé en tokens, reset, typographie, global, utilitaires et impression, avec cascade layers.

Les images publiées sont locales et passent par Astro `Image` ou `Picture`, avec dimensions connues. Les polices sont auto-hébergées.

### Internationalisation

Les locales prévues sont `fr`, `en`, `el`, `bg`, `ro`, `ar`, `sr`, `ru` et `ka`.

- `fr` est la locale par défaut, sans préfixe, et la seule activée au lancement.
- Une locale désactivée n’apparaît ni dans la navigation ni dans le sélecteur de langue.
- Les variantes utilisent un `translationKey` stable.
- L’arabe reçoit `dir="rtl"`.
- Une route traduite n’existe que si son contenu est publié.
- `hreflang` relie uniquement les traductions effectivement publiées.

### SEO

Le layout de base centralise :

- titre unique et description ;
- canonical construit depuis `PUBLIC_SITE_URL` ;
- métadonnées Open Graph ;
- image sociale locale ;
- directives robots ;
- locale et direction du document.

Le sitemap ne contient que des routes publiées. Les fonctions JSON-LD génèrent `Organization`, `Article`, `Event` et `BreadcrumbList` selon le type de page. Elles n’intègrent aucune coordonnée, personne, date, relation ou donnée financière non validée.

### Qualité

La fondation comprend :

- ESLint ;
- Prettier avec prise en charge Astro ;
- Stylelint ;
- `astro check` ;
- Vitest ;
- Playwright et axe ;
- GitHub Actions pour format, lint, stylelint, check, tests, E2E et build.

Les tests du shell couvrent au minimum desktop et mobile, navigation clavier, Escape, retour du focus, absence d’erreurs console, 404 et accessibilité automatisée.

### Docker et Nginx

Le conteneur est multi-stage :

1. une image Node.js 24 installe pnpm 11 et construit `dist/` avec le lockfile ;
2. une image Nginx sert uniquement la sortie statique.

Nginx fournit :

- une vraie page 404 ;
- compression des formats textuels appropriés ;
- cache long et immuable pour les assets hashés ;
- cache prudent pour les documents HTML ;
- headers de sécurité raisonnables et testés avant activation.

HSTS n’est activé qu’après stabilisation de HTTPS. Une CSP n’est pas copiée sans vérifier les besoins réels du site.

## Conséquences

### Positives

- HTML statique rapide et portable ;
- JavaScript client minimal ;
- contenu validé au build ;
- trajectoire multilingue prévue sans exposer de pages vides ;
- SEO et données structurées testables par fonctions pures ;
- même artefact déployable sur Nginx, CDN ou plateforme statique.

### Contraintes

- toute fonction nécessitant un serveur doit utiliser un service externe explicite ;
- une reconstruction est nécessaire pour publier un contenu ;
- la toolchain Node.js 24 et pnpm 11 doit être disponible en local et en CI ;
- les versions majeures choisies doivent rester verrouillées et leurs mises à jour faire l’objet d’une validation complète.

## Alternatives écartées

- Un framework client global : poids et complexité injustifiés pour le shell éditorial.
- Un rendu serveur par défaut : besoin opérationnel non démontré pour les phases initiales.
- Une plateforme de déploiement propriétaire comme architecture : contraire à l’objectif de portabilité.
- Des polices distantes : incompatibles avec les objectifs de performance et de confidentialité.
