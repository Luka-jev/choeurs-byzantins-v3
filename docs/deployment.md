# Déploiement

Ce document décrit la construction et le déploiement du socle statique des Chœurs Byzantins.
Il ne constitue pas un rapport de validation : aucune commande n’est réputée réussie tant que
son résultat n’a pas été observé et rapporté.

## Cible d’exploitation

Astro produit un répertoire `dist/` entièrement statique. Le même artefact peut être :

- servi par l’image Nginx fournie ;
- publié sur un CDN ou une plateforme statique ;
- déployé derrière un reverse proxy, sans runtime Node en production.

Le déploiement de référence utilise :

- Node.js 24.17.0 pendant le build ;
- pnpm 11.11.0 pendant l’installation et le build ;
- Nginx 1.28 Alpine au runtime ;
- le port HTTP 8080 dans le conteneur.

La version exacte d’Astro reste celle verrouillée par `package.json` et `pnpm-lock.yaml`.

## Prérequis

### Build local

- Node.js `24.17.0` ;
- pnpm `11.11.0` ;
- Corepack ou une installation équivalente de pnpm ;
- accès au registre de paquets pour une première installation ;
- Chromium Playwright pour la validation E2E.

### Build conteneurisé

- Docker compatible avec les Dockerfiles multi-stage ;
- Docker Compose v2 pour `compose.yaml` ;
- accès au registre de paquets pendant le stage de build.

Vérifier les versions locales :

```sh
node --version
pnpm --version
docker --version
docker compose version
```

## Configuration de build

Les variables documentées sont :

| Variable                | Format                    | Exposition    | Comportement si vide          |
| ----------------------- | ------------------------- | ------------- | ----------------------------- |
| `PUBLIC_SITE_URL`       | Origine HTTPS sans chemin | Publique      | Valeur de scaffold par défaut |
| `PUBLIC_DONATION_URL`   | URL HTTPS absolue         | Publique      | Don indisponible              |
| `CONTACT_FORM_ENDPOINT` | URL HTTPS absolue         | Build/serveur | Contact indisponible          |
| `NEWSLETTER_ENDPOINT`   | URL HTTPS absolue         | Build/serveur | Newsletter indisponible       |
| `ANALYTICS_DOMAIN`      | Domaine sans protocole    | Build         | Aucun analytics               |

La valeur de `PUBLIC_SITE_URL` alimente les canonical, le sitemap et les URL absolues. Elle doit
être définie pour chaque environnement public :

```dotenv
PUBLIC_SITE_URL=https://www.choeursbyzantins.fr
```

Ne jamais placer de secret dans `PUBLIC_*`. Ne pas injecter de clé privée ou jeton dans une
construction statique. Les endpoints externes ne doivent pas simuler une réussite lorsqu’ils
sont absents.

Les variables sont lues au build. Toute modification nécessite une nouvelle construction de
`dist/`.

## Construction locale

Installer les dépendances de façon reproductible :

```sh
corepack enable
corepack prepare pnpm@11.11.0 --activate
pnpm install --frozen-lockfile
```

Créer la configuration locale sans écraser un fichier existant :

```sh
cp -n .env.example .env
```

Construire :

```sh
pnpm build
```

Le seul artefact à déployer est `dist/`. Le prototype à la racine, les DOCX, les originaux,
les tests et les dépendances de développement ne font pas partie de cet artefact.

Inspecter localement le résultat :

```sh
pnpm preview
```

La prévisualisation Astro aide à contrôler le build ; elle ne remplace pas la validation Nginx
ni les tests E2E.

## Contrat de l’artefact statique

Avant déploiement, vérifier dans `dist/` :

- une page d’accueil minimale et le shell attendu ;
- `404.html` ;
- `sitemap-index.xml` ou le fichier sitemap généré par l’intégration installée ;
- `robots.txt` adapté à l’environnement public ;
- les assets Astro hashés sous `_astro/` ;
- l’absence du prototype racine et de `content-source/` ;
- l’absence de `/dev/styleguide/` ;
- l’absence de route générée pour un contenu `draft` ou `review`.

Le site utilise des URL avec slash final. L’hébergeur doit servir les `index.html` de répertoire
et renvoyer la vraie page 404 pour une route inexistante.

Le styleguide `/dev/styleguide/` est strictement réservé au serveur de développement. Il n’est
ni une page `noindex` de production, ni une page cachée : il doit être absent du build.

## Validation avant déploiement

Exécuter depuis une installation figée :

```sh
pnpm format:check
pnpm lint
pnpm stylelint
pnpm check
pnpm test
pnpm test:e2e
pnpm build
```

`pnpm ci` agrège tous les contrôles précédents sauf Playwright :

```sh
pnpm ci
pnpm test:e2e
```

Pour une première exécution locale de Playwright :

```sh
pnpm exec playwright install chromium
pnpm test:e2e
```

Ne pas poursuivre un déploiement officiel si une commande requise échoue. Conserver le message
d’erreur et les artefacts Playwright plutôt que de masquer l’échec.

## Image Docker

### Construction directe

```sh
docker build \
  --build-arg PUBLIC_SITE_URL=https://www.choeursbyzantins.fr \
  --tag choeurs-byzantins:local \
  .
```

Le Dockerfile :

1. part de `node:24.17.0-alpine` ;
2. active pnpm 11.11.0 via Corepack ;
3. exécute `pnpm install --frozen-lockfile` ;
4. construit `dist/` ;
5. copie uniquement `dist/` dans `nginx:1.28-alpine`.

Lancer l’image :

```sh
docker run --rm --publish 8080:8080 choeurs-byzantins:local
```

Contrôler ensuite `http://localhost:8080/` et une route inexistante. Le healthcheck interroge la
racine sur le port 8080.

### Docker Compose

```sh
PUBLIC_SITE_URL=https://www.choeursbyzantins.fr docker compose up --build
```

Compose publie le port 8080 et applique `restart: unless-stopped`. Pour arrêter :

```sh
docker compose down
```

Le build Compose ne transmet actuellement que `PUBLIC_SITE_URL`. Si une fonctionnalité externe
est ajoutée, sa configuration de build doit être ajoutée explicitement et documentée sans
introduire de secret dans l’image.

## Configuration Nginx

`nginx.conf` fournit le comportement de référence :

- écoute IPv4 et IPv6 sur 8080 ;
- racine `/usr/share/nginx/html` ;
- encodage UTF-8 ;
- compression gzip des formats textuels ;
- cache annuel `immutable` pour `/_astro/` ;
- `no-cache` pour les documents et routes ;
- `X-Content-Type-Options: nosniff` ;
- `Referrer-Policy: strict-origin-when-cross-origin` ;
- politique de permissions désactivant caméra, géolocalisation et microphone ;
- `error_page 404 /404.html`.

Une route inconnue doit répondre avec le statut HTTP 404, pas avec `index.html` et un statut 200.

La configuration n’active volontairement ni HSTS ni CSP :

- HSTS n’est pertinent qu’après stabilisation de HTTPS sur le domaine final ;
- une CSP doit être construite et testée avec les services effectivement retenus.

Le reverse proxy ou CDN placé devant Nginx doit conserver les codes de statut et ne pas transformer
le site en fallback de type SPA.

## Hébergement statique sans Docker

Pour une plateforme statique :

1. utiliser Node 24.17.0 et pnpm 11.11.0 ;
2. exécuter `pnpm install --frozen-lockfile` ;
3. définir `PUBLIC_SITE_URL` ;
4. exécuter `pnpm build` ;
5. publier uniquement `dist/` ;
6. configurer `404.html` comme page d’erreur ;
7. appliquer un cache immuable aux fichiers hashés de `/_astro/` ;
8. garder les documents HTML revalidables ;
9. vérifier que les slashes finaux et codes 404 sont conservés.

Ne pas publier la racine du dépôt. Cela exposerait le prototype, les sources Word, la
documentation interne et des médias sans droits validés.

## CI

Le workflow `.github/workflows/ci.yml` s’exécute sur pull request et sur push vers `main`.

### Job qualité

- installe pnpm 11.11.0 ;
- installe Node 24.17.0 ;
- exécute `pnpm install --frozen-lockfile` ;
- exécute `pnpm ci` ;
- conserve `dist/` comme artefact si le job réussit.

### Job E2E

- utilise les mêmes versions Node et pnpm ;
- installe Chromium avec ses dépendances système ;
- exécute `pnpm test:e2e` ;
- conserve `playwright-report/` et `test-results/` en cas d’échec.

Un artefact CI ne doit être déployé que si les jobs requis sont réussis. Ce document ne certifie
aucun run CI.

## Checklist de publication

### Contenu

- [ ] Tous les contenus exposés ont `status: published` après approbation.
- [ ] La chorale bulgare reste absente des routes publiques tant que sa source manque.
- [ ] Aucun partenaire `prospective` n’est présenté comme confirmé.
- [ ] Les noms, rôles, dates, adresses et chiffres ont été revus.
- [ ] Les pages légales requises sont validées.

### Médias

- [ ] Aucun média temporaire de `assets/img/` n’est présent dans `dist/`.
- [ ] Chaque média publié possède droits, crédit, dimensions et texte alternatif.
- [ ] Le logo, l’affiche et l’image sociale ont une provenance validée.
- [ ] Le hero réel respecte les objectifs LCP et responsive.

### Fonctionnel et conformité

- [ ] Les services externes sont soit configurés et testés, soit présentés comme indisponibles.
- [ ] Aucun formulaire ne simule de succès.
- [ ] Le don redirige vers l’URL officielle HTTPS.
- [ ] Le sitemap et les canonical utilisent le domaine de l’environnement.
- [ ] `robots.txt` correspond à l’intention d’indexation.
- [ ] `/dev/styleguide/` répond 404 dans l’artefact de production.

### Qualité et exploitation

- [ ] Toutes les commandes de validation ont été exécutées avec succès.
- [ ] Le test desktop et mobile ne rapporte aucune erreur console.
- [ ] La 404 Nginx renvoie réellement le statut 404.
- [ ] Les headers et caches ont été inspectés.
- [ ] Le healthcheck du conteneur passe.
- [ ] L’artefact ou l’image déployée est identifié de manière immuable.
- [ ] Une version précédente validée est disponible pour rollback.

## Rollback

Le rollback doit remplacer l’artefact courant par un `dist/` ou une image Nginx précédemment
validés, sans reconstruire à partir de dépendances flottantes.

Procédure minimale :

1. identifier la dernière image ou archive validée ;
2. redéployer cet artefact sans modification ;
3. vérifier racine, navigation, 404 et headers ;
4. consigner la cause du rollback ;
5. corriger sur une nouvelle version plutôt que modifier le conteneur en place.

L’audit initial a constaté un répertoire `.git/` vide. Tant que l’historique officiel n’est pas
rétabli, Git ne peut pas être présenté comme mécanisme de rollback disponible dans cet espace de
travail.

## Limites connues du socle

- Le prototype V1 est conservé à la racine, mais exclu du build.
- Les photographies temporaires de basilique ne sont pas publiables.
- Les droits du logo et de l’affiche doivent encore être documentés.
- Les contenus importés restent `draft` ou `review` jusqu’à approbation.
- Le français est la seule locale activée.
- Les endpoints de don, contact et newsletter peuvent rester non configurés.
- HSTS et CSP nécessitent une décision de release après tests.
- L’état Git initial ne permettait ni historique ni checkpoints.

Voir également :

- [audit initial](audit-initial.md) ;
- [fondation Astro statique](decisions/0001-astro-static-foundation.md) ;
- [flux éditorial](decisions/0002-content-publication-workflow.md) ;
- [prototype et médias](decisions/0003-legacy-prototype-and-media.md) ;
- [qualité et exploitation](QUALITY.md).
