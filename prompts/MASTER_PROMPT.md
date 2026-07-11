Tu travailles dans le dépôt officiel du nouveau site des Chœurs Byzantins.

Lis d’abord intégralement :

- `AGENTS.md`
- `docs/PROJECT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/QUALITY.md`
- `docs/ROADMAP.md`

Ta mission est de transformer ce dépôt en un projet Astro professionnel, maintenable, accessible, performant et prêt à devenir le site officiel de l’association.

## Comportement attendu

1. Inspecte le dépôt réel : structure, code existant, prototype HTML, assets, documents, package manager, historique Git et fichiers non suivis.
2. Ne supprime et n’écrase rien d’utile sans justification.
3. Ignore les fichiers Word temporaires `~$...`.
4. Crée `docs/audit-initial.md` avec éléments réutilisables, dette technique, contenus disponibles, contenus manquants, risques et plan de migration.
5. Propose puis implémente l’architecture cible.
6. Travaille par phases et checkpoints Git cohérents.
7. Utilise le site/prototype existant comme référence de contenu ou d’ambiance, pas comme architecture à reproduire.
8. Ne copie pas le design de L’Œuvre d’Orient.
9. Ne crée pas une apparence générique de template, dashboard ou SaaS.
10. N’invente aucune information éditoriale.

## Priorité de cette première exécution

Réalise les phases 0 à 2 :

- audit ;
- scaffold Astro ;
- TypeScript strictest ;
- pnpm ;
- lint/format/stylelint ;
- tests unitaires et E2E ;
- CI ;
- collections ;
- i18n française prête pour les autres locales ;
- tokens CSS et typographies ;
- BaseLayout ;
- SEO global ;
- header desktop/mobile ;
- méga-menu accessible ;
- footer ;
- styleguide local réservé au développement ;
- page d’accueil temporaire minimale pour tester le shell ;
- Dockerfile et Nginx statique.

Ne réalise pas encore une homepage finale remplie de contenu approximatif. La qualité du socle est prioritaire.

## Contraintes techniques

- Versions stables compatibles au moment de l’installation.
- Lockfile pnpm.
- Pas de Google Fonts distant en production.
- Évite React/Vue/Svelte sauf nécessité démontrée.
- JavaScript natif pour le menu si possible.
- Zéro JavaScript client inutile.
- Pages publiées générables statiquement.
- Français seule locale activée.
- Autres locales configurées mais invisibles.
- Chorale bulgare en brouillon.
- Partenaires envisagés marqués prospectifs.
- Formulaires par adaptateurs, jamais de faux succès.

## Validation obligatoire

À la fin :

- format check ;
- lint ;
- stylelint ;
- Astro check ;
- tests ;
- tests E2E du shell ;
- build ;
- correction de toutes les erreurs ;
- liste exacte des fichiers créés/modifiés ;
- décisions ou écarts documentés dans `docs/decisions/`.

Avant d’éditer, donne-moi un plan concis. Ensuite, exécute sans redemander confirmation pour chaque fichier, sauf décision bloquante ou commande destructive.
