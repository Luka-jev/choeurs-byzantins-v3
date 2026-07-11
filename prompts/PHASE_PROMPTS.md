# Prompts à lancer après le master prompt

## 1 — Vérifier le scaffold

Continue le projet en suivant `AGENTS.md`. Termine ou vérifie la phase 1 : Astro stable, TypeScript strictest, pnpm, lockfile, scripts, ESLint, Prettier Astro, Stylelint, Vitest, Playwright, CI, sitemap, collections, `.env.example`, Dockerfile/Nginx, README et absence de dépendances inutiles. Ajoute un test de composant et un E2E minimal. Exécute `pnpm ci`, `pnpm test:e2e` et `pnpm build`.

## 2 — Fondation visuelle

Implémente le shell et le design system premium selon `docs/PROJECT_SPEC.md` : tokens, reset, typographies auto-hébergées, primitives, BaseLayout, EditorialLayout, utility bar, header, navigation desktop, méga-menu « Nous connaître », navigation mobile, sélecteur de langue n’affichant que les locales publiées, breadcrumbs, footer, skip link, SEO global, Organization JSON-LD, 404 et styleguide de développement. Teste clavier, Escape, retour focus, mobile, axe, reduced motion et console.

## 3 — Accueil final

Réalise la homepage en français : hero « Un conservatoire vivant des traditions byzantines », manifeste, trois missions, cinq traditions avec Bulgare en préparation, Académie, pratique liturgique, événement, Recherche & publications, démarche partenariale, soutien, actualités/presse si données. Pas d’invention. Images locales optimisées. Responsive 390/768/1024/1440. Tests E2E, axe et Lighthouse.

## 4 — Importer les contenus

Utilise les DOCX dans `content-source/docx/`. Améliore `scripts/import-docx.ts`, génère des brouillons, nettoie titres/listes/citations/caractères parasites et crée les pages : Notre histoire, Discours fondateur, Vision & missions, Organisation, Le chant byzantin, Saint Jean Koukouzèle, chorales grecque/antiochienne/roumaine/serbe, Les concerts de l’association. Laisse Bulgare non publiée. Signale les faits à vérifier et n’altère pas les citations sans le signaler. Ajoute index, contenus liés, breadcrumbs, metas et tests.

## 5 — Événements et sections futures

Construis agenda, modèle événement, archives et concert fondateur avec données confirmées. Puis crée les index Académie, Formations, Recherche, Partenaires, Soutenir, Presse & contact. Une page sans contenu réel reste `draft` ou présente clairement un projet en préparation, sans faux programme, prix, partenariat ou date.

## 6 — Préparer la release

Effectue revue routes/contenus/brouillons, liens, navigateurs, clavier, axe, Lighthouse, images/alt, metas/canonical/OG/sitemap/JSON-LD, robots, CSP/headers, conteneur Nginx, 404, formulaires configurés, dépendances, licences média, déploiement et rollback. Crée `docs/release-checklist.md`. Ne masque aucun échec.
