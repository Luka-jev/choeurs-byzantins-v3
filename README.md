# Chœurs Byzantins — Socle Astro

Socle professionnel du futur site officiel des Chœurs Byzantins. Les phases 0 à 2 couvrent
l’audit initial, l’architecture statique, les collections éditoriales, l’internationalisation,
le SEO global, le design system, le shell accessible, les tests, la CI et le déploiement
Docker/Nginx.

La page d’accueil de ce socle reste volontairement minimale. Elle sert à valider l’architecture
et le shell ; elle ne constitue pas la future page d’accueil éditoriale.

## Stack

- Astro statique, version verrouillée dans `package.json` ;
- TypeScript basé sur `astro/tsconfigs/strictest` ;
- Node.js 24.17.0 ;
- pnpm 11.11.0 ;
- Astro Content Collections et schémas Zod ;
- CSS natif structuré, sans framework client global ;
- ESLint, Prettier, Stylelint, Vitest, Playwright et axe ;
- GitHub Actions ;
- Docker multi-stage et Nginx statique.

Le manifeste est la référence pour la version exacte d’Astro et des outils installés. Le lockfile
doit rester synchronisé avec lui.

## Prérequis

- Node.js `24.17.0`, également déclaré dans `.nvmrc` ;
- pnpm `11.11.0` ;
- Corepack, ou une installation explicite de la même version de pnpm ;
- Chromium Playwright pour les tests E2E ;
- Docker avec Compose, uniquement pour valider ou exécuter l’image de production.

Avec Corepack :

```sh
corepack enable
corepack prepare pnpm@11.11.0 --activate
node --version
pnpm --version
```

Les deux dernières commandes doivent afficher respectivement Node `v24.17.0` et pnpm `11.11.0`.

## Installation et développement

```sh
pnpm install --frozen-lockfile
cp -n .env.example .env
pnpm dev
```

Le serveur Astro écoute par défaut sur `http://localhost:4321/`.

Pour installer Chromium avant le premier E2E :

```sh
pnpm exec playwright install chromium
```

Ne placez aucun secret dans une variable `PUBLIC_*`. Les fichiers `.env` locaux sont ignorés
par Git.

## Scripts

| Commande              | Rôle                                                     |
| --------------------- | -------------------------------------------------------- |
| `pnpm dev`            | Lance le serveur Astro de développement                  |
| `pnpm build`          | Produit le site statique dans `dist/`                    |
| `pnpm preview`        | Sert localement un build Astro existant                  |
| `pnpm check`          | Exécute les diagnostics Astro et TypeScript              |
| `pnpm lint`           | Vérifie JavaScript, TypeScript et Astro avec ESLint      |
| `pnpm stylelint`      | Vérifie les styles de `src/`                             |
| `pnpm format`         | Formate les fichiers pris en charge                      |
| `pnpm format:check`   | Vérifie le format sans modifier les fichiers             |
| `pnpm test`           | Exécute les tests Vitest une fois                        |
| `pnpm test:watch`     | Exécute Vitest en mode interactif                        |
| `pnpm test:e2e`       | Exécute les scénarios Playwright desktop et mobile       |
| `pnpm test:e2e:ui`    | Ouvre l’interface Playwright                             |
| `pnpm content:import` | Importe les DOCX en brouillons sans publier              |
| `pnpm content:audit`  | Audite les statuts et métadonnées éditoriales            |
| `pnpm links:audit`    | Audite les liens internes du build                       |
| `pnpm ci`             | Enchaîne format, lint, styles, check, unitaires et build |

`pnpm ci` n’inclut pas Playwright. Exécuter `pnpm test:e2e` séparément pour la validation
complète.

## Structure

```text
.
├── src/
│   ├── assets/              # Polices, images et icônes publiables
│   ├── components/          # Primitives, shell, éditorial et SEO
│   ├── config/              # Site, navigation, locales et services externes
│   ├── content/             # Collections éditoriales validées par Zod
│   ├── i18n/                # Textes d’interface, routes et helpers de locale
│   ├── layouts/             # Layouts Astro
│   ├── lib/                 # URL, SEO, données structurées et logique pure
│   ├── pages/               # Routes statiques
│   └── styles/              # Tokens, reset, typographie et styles globaux
├── tests/
│   ├── unit/
│   └── e2e/
├── scripts/                 # Import et audits hors runtime
├── public/                  # Fichiers publics copiés sans transformation
├── content-source/          # DOCX et originaux, jamais servis directement
├── docs/                    # Cadrage, audit, décisions et exploitation
├── index.html               # Prototype V1 conservé hors du build Astro
├── Dockerfile
├── nginx.conf
└── compose.yaml
```

Les composants visuels ne connaissent pas les routes métier. La navigation, les locales et les
services externes sont centralisés dans `src/config/`. Les pages restent minces.

## Contenus et publication

Les DOCX de `content-source/docx/` sont des sources éditoriales initiales, pas des pages
publiées. L’import :

- ignore les fichiers temporaires `~$...` ;
- conserve la provenance et les noms propres ;
- génère `status: draft` ;
- ne remplace pas silencieusement une entrée éditée ;
- ne publie jamais automatiquement.

Les statuts sont `draft`, `review` et `published`. Seules les entrées `published` peuvent
générer une route, apparaître dans un listing, le sitemap ou les données structurées.

La chorale bulgare reste en brouillon, car son document source manque. Les partenaires envisagés
restent `prospective` et en brouillon. Aucune donnée manquante ne doit être inventée.

Voir [le flux éditorial](docs/decisions/0002-content-publication-workflow.md).

## Internationalisation et SEO

Le français est la locale par défaut, non préfixée et seule visible. Les locales `en`, `el`,
`bg`, `ro`, `ar`, `sr`, `ru` et `ka` sont préparées mais désactivées. L’arabe est configuré
en RTL. Une locale ou un `hreflang` n’est exposé qu’après publication d’une traduction relue.

Le socle centralise :

- titres, descriptions et canonical ;
- Open Graph et Twitter Cards ;
- directives robots ;
- données `Organization` minimales et sérialisées de façon sûre ;
- sitemap filtrant les routes non publiées et les routes de développement.

`PUBLIC_SITE_URL` doit correspondre à l’origine publique réelle avant un déploiement.

## Variables d’environnement

Copier `.env.example` vers `.env` pour le développement local.

| Variable                | Usage                                    | Absence                                  |
| ----------------------- | ---------------------------------------- | ---------------------------------------- |
| `PUBLIC_SITE_URL`       | Origine canonique HTTPS du site          | Utilise la valeur de scaffold documentée |
| `PUBLIC_DONATION_URL`   | URL HTTPS du prestataire officiel de don | Action de don indisponible               |
| `CONTACT_FORM_ENDPOINT` | Endpoint HTTPS du formulaire de contact  | Formulaire indisponible                  |
| `NEWSLETTER_ENDPOINT`   | Endpoint HTTPS d’inscription             | Newsletter indisponible                  |
| `ANALYTICS_DOMAIN`      | Domaine analytics sans protocole         | Aucun analytics                          |

Une configuration absente ne doit jamais déclencher un faux succès. Aucun paiement n’est traité
par le site.

## Styleguide de développement

Le design system est inspectable à l’adresse :

```text
/dev/styleguide/
```

Cette route est réservée à `pnpm dev`. Elle ne doit pas être générée dans le build de production,
liée depuis la navigation publique ou incluse dans le sitemap. Toute modification du design
system doit être vérifiée dans le styleguide, puis sur le shell responsive.

## Prototype et médias

Le prototype historique reste volontairement à la racine :

- `index.html` ;
- `assets/css/main.css` ;
- `assets/js/main.js` ;
- `assets/img/`.

Astro ne l’utilise pas pour produire `dist/`. Il sert uniquement de référence de contenu et
d’ambiance.

Les photographies de basilique présentes dans `assets/img/` sont temporaires et non publiables.
Le logo et l’affiche nécessitent encore une confirmation documentée de leur provenance et de
leurs droits. Un média n’entre dans `src/assets/` qu’avec crédit, droits, dimensions et texte
alternatif validés.

Voir [la décision sur le prototype et les médias](docs/decisions/0003-legacy-prototype-and-media.md).

## CI

`.github/workflows/ci.yml` exécute deux jobs sur les pull requests et les pushes vers `main` :

1. `pnpm ci`, puis conservation de `dist/` comme artefact ;
2. installation de Chromium et `pnpm test:e2e`, avec diagnostics Playwright en cas d’échec.

La CI utilise Node 24.17.0, pnpm 11.11.0 et `pnpm install --frozen-lockfile`.

La présence des jobs ne vaut pas preuve de réussite. Seul un run CI terminé avec succès ou une
exécution locale rapportée peut valider le scaffold.

## Docker et déploiement

```sh
PUBLIC_SITE_URL=https://www.choeursbyzantins.fr docker compose up --build
```

Le site est alors servi sur `http://localhost:8080/`. Le Dockerfile construit `dist/` avec
Node 24.17.0 et pnpm 11.11.0, puis Nginx 1.28 sert les fichiers statiques avec compression,
cache des assets hashés, headers de base, vraie 404 et healthcheck.

Les procédures détaillées, contrôles préalables et limites sont dans
[docs/deployment.md](docs/deployment.md).

## Limite Git initiale

Lors de l’audit, `.git/` était vide et Git ne reconnaissait pas le dossier comme dépôt.
L’historique, les fichiers suivis et les checkpoints antérieurs n’étaient donc pas inspectables.
Ne pas présenter une initialisation neuve comme une récupération de cet historique.

Voir [l’audit initial](docs/audit-initial.md).

## Validation obligatoire

Les commandes suivantes constituent la validation attendue ; leur présence ici n’affirme pas
qu’elles ont déjà réussi :

```sh
pnpm format:check
pnpm lint
pnpm stylelint
pnpm check
pnpm test
pnpm test:e2e
pnpm build
```

Toute conclusion de tâche doit indiquer les commandes réellement exécutées, leur résultat et les
limites restantes.

## Documentation

- [Spécification produit](docs/PROJECT_SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Qualité et exploitation](docs/QUALITY.md)
- [Roadmap](docs/ROADMAP.md)
- [Audit initial](docs/audit-initial.md)
- [Décisions d’architecture](docs/decisions/)
- [Déploiement](docs/deployment.md)
