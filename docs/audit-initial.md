# Audit initial du dépôt

Date de l’audit : 11 juillet 2026  
Périmètre : état du dépôt avant le scaffold Astro des phases 0 à 2.

## Résumé exécutif

Le dépôt contient une maquette éditoriale statique complète, des documents Word servant de sources initiales et quelques médias. Il ne contenait, au début de l’audit, aucun projet Node ou Astro, aucune chaîne de qualité et aucune configuration de déploiement.

Le prototype est utile comme référence de ton, de composition et d’interactions. Il ne constitue pas une architecture à prolonger. Il reste conservé à la racine pendant la migration afin de ne perdre ni contenu ni intention graphique.

Deux limites initiales doivent rester explicites :

1. `.git/` était un répertoire vide et en lecture seule. Git ne reconnaissait donc pas le dossier comme dépôt ; l’historique, les fichiers suivis ou non suivis et les checkpoints antérieurs étaient inaccessibles.
2. `node`, `npm`, `corepack` et `pnpm` étaient absents du `PATH`. Aucune validation Node, Astro, Vitest ou Playwright ne pouvait être exécutée au moment de l’audit.

La fondation cible retient Astro 7, Node.js 24 et pnpm 11, avec versions verrouillées par le manifeste et le lockfile. Cette cible est documentée dans [0001 — Fondation Astro statique](decisions/0001-astro-static-foundation.md).

## Instructions applicables

Les documents lus intégralement avant l’audit sont :

- `AGENTS.md` ;
- `docs/PROJECT_SPEC.md` ;
- `docs/ARCHITECTURE.md` ;
- `docs/QUALITY.md` ;
- `docs/ROADMAP.md`.

Aucun `AGENTS.md` imbriqué n’existait dans le dépôt audité. Les dossiers `.agents/` et `.codex/` étaient vides.

## Inventaire initial

L’état initial comptait 35 fichiers, 13 dossiers et environ 3,5 Mio hors métadonnées Git.

```text
.
├── AGENTS.md
├── CREDITS.md
├── README.md
├── index.html
├── robots.txt
├── favicon.png
├── assets/
│   ├── css/main.css
│   ├── js/main.js
│   └── img/
├── content/content-map.md
├── content-source/
│   ├── README.md
│   ├── docx/
│   └── media-originals/
├── docs/
└── prompts/
```

Éléments absents au début de l’audit :

- `package.json` et lockfile ;
- configuration Astro et TypeScript ;
- ESLint, Prettier et Stylelint ;
- Vitest, Playwright et axe ;
- `src/`, `public/`, `tests/` et `scripts/` ;
- `.github/workflows/` ;
- `.env.example`, `.editorconfig` et `.gitignore` ;
- Dockerfile, configuration Nginx et Compose ;
- documentation de décisions.

## État Git initial

Le chemin `.git/` existait, mais ne contenait aucun fichier ni sous-dossier. Les commandes suivantes échouaient avec `not a git repository` :

```text
git status --short --branch
git log --oneline
git rev-parse --show-toplevel
```

Il était donc impossible de :

- connaître la branche ou les remotes ;
- inspecter l’historique ;
- distinguer les fichiers suivis, modifiés ou non suivis ;
- vérifier que des fichiers provenaient d’un commit antérieur ;
- créer les checkpoints Git demandés sans rétablir d’abord un dépôt valide.

Un `git init` aveugle n’est pas considéré comme une récupération de l’historique. L’absence de métadonnées doit rester signalée tant qu’un historique officiel n’a pas été restauré ou qu’une initialisation neuve n’a pas été décidée explicitement.

## Prototype existant

### Structure

Le prototype est une page statique sans dépendance :

- `index.html` : 596 lignes ;
- `assets/css/main.css` : 802 lignes ;
- `assets/js/main.js` : 158 lignes.

Il comprend une utility bar, un header à deux niveaux, un méga-menu « Nous connaître », une navigation mobile plein écran, une page d’accueil éditoriale longue et un footer.

### Éléments réutilisables

Les éléments suivants sont de bonnes références pour le futur shell :

- palette bleu nuit, ivoire et accents dorés ;
- hiérarchie de titres serif et interface sans-serif ;
- composition éditoriale, photographique et monumentale ;
- grands espacements, règles fines et angles peu arrondis ;
- lien d’évitement et structure `header`, `nav`, `main`, `footer` ;
- un seul `h1` ;
- état `aria-expanded` des menus ;
- fermeture par Escape ;
- retour du focus vers le déclencheur du menu mobile ;
- fallback sans JavaScript et prise en compte de `prefers-reduced-motion` ;
- formulations prospectives pour l’Académie et les partenariats ;
- signalement visible du contenu bulgare en préparation.

Ces éléments doivent être réinterprétés en composants Astro et styles structurés. Le HTML, le CSS et le JavaScript ne doivent pas être copiés en bloc.

### Dette technique et fonctionnelle

- Google Fonts est chargé à distance depuis `index.html`.
- Le CSS est monolithique, sans cascade layers, avec de nombreuses valeurs répétées.
- Les tokens diffèrent partiellement de la palette et de la grille de `PROJECT_SPEC.md`.
- Manrope est utilisé alors que la cible prévoit Source Sans 3.
- Le JavaScript global gère animations, rail, don et newsletter, même si ces fonctions ne sont pas nécessaires au shell.
- Le méga-menu ne rend pas le focus au déclencheur après Escape.
- Le menu mobile ne piège pas le focus et ne rend pas le reste du document inerte.
- Un redimensionnement pendant l’ouverture du menu mobile peut conserver le verrouillage du défilement.
- Les boutons du rail restent focalisables dans un conteneur `aria-hidden="true"`.
- Les contrôles de don utilisent un modèle ARIA d’onglets incomplet.
- Toutes les locales futures sont affichées dans le menu mobile alors qu’elles ne sont pas publiées.
- Des liens de réseaux sociaux, de pages légales et d’adhésion pointent vers `#`.
- Le formulaire de newsletter intercepte la soumission et affiche un faux succès.
- Le don pointe vers la page générique de HelloAsso et propose des montants non configurés.
- Des coordonnées et informations administratives sont codées dans le prototype sans source locale de validation.
- Les images n’ont ni dimensions HTML, ni variantes responsive, ni optimisation Astro.
- Le hero est une image CSS de plus de 1 Mio, défavorable au LCP.
- Le SEO se limite au titre et à la description ; canonical, Open Graph, JSON-LD et sitemap sont absents.
- `robots.txt` bloque toute indexation avec `Disallow: /`.

Le prototype reste à la racine et hors de la sortie Astro. Sa conservation et le traitement de ses médias sont définis dans [0003 — Prototype historique et médias](decisions/0003-legacy-prototype-and-media.md).

## Médias disponibles

| Fichier                                    |  Dimensions | Statut initial                                                    |
| ------------------------------------------ | ----------: | ----------------------------------------------------------------- |
| `favicon.png`                              |     96 × 96 | Réutilisable provisoirement                                       |
| `assets/img/logo.png`                      |   834 × 833 | Logo issu du site existant ; source et droits à confirmer         |
| `assets/img/logo-512.png`                  |   512 × 511 | Variante utilisée par le prototype ; source et droits à confirmer |
| `assets/img/concert-saint-denis-2026.webp` | 1100 × 1649 | Affiche issue du site existant ; droits et original à confirmer   |
| `assets/img/basilica-hero.webp`            | 2200 × 1650 | Temporaire, non publiable                                         |
| `assets/img/basilica-rose-window.webp`     | 1600 × 1200 | Temporaire, non publiable                                         |
| `assets/img/basilica-stained-glass.webp`   | 1600 × 1200 | Temporaire, non publiable                                         |

`CREDITS.md` indique que les trois photographies de la basilique proviennent d’une page éditoriale Cestee. Elles matérialisent uniquement l’ambiance de la maquette et ne doivent pas entrer dans la production sans licence et attribution validées.

`content-source/media-originals/` était vide. Aucun DOCX ne contenait de média embarqué. Il manque donc les originaux, les droits, les crédits structurés, les textes alternatifs éditoriaux et les points focaux.

## Sources éditoriales

Onze DOCX valides étaient présents, pour environ 7 245 mots. Les deux fichiers de verrouillage Word `~$...` font 162 octets et doivent rester ignorés.

| Document                                     | Volume approximatif | Traitement requis                                             |
| -------------------------------------------- | ------------------: | ------------------------------------------------------------- |
| `1 Notre Histoire.docx`                      |            735 mots | Brouillon à réviser                                           |
| `2. Discours fondateur.docx`                 |            832 mots | Brouillon ; citation à préserver                              |
| `3. Présentation.docx`                       |            605 mots | Vision et missions ; ambitions à garder prospectives          |
| `4. Organisation de l.docx`                  |            490 mots | Brouillon ; gouvernance à valider                             |
| `5. Le chant Byzantin Jerome CLER.docx`      |            985 mots | Publication attribuée à Jérôme Cler                           |
| `0. Saint Patron Saint Jean Koukouzèle.docx` |            527 mots | `review` ; source Wikipédia déclarée                          |
| `2. Chorale Grecque.docx`                    |            530 mots | Brouillon ; rôles et effectifs à dater                        |
| `3. Chorale Antiochienne.docx`               |            739 mots | Brouillon ; informations personnelles et temporaires à revoir |
| `4. Chorale Roumaine.docx`                   |            763 mots | Brouillon                                                     |
| `5. Chorale Serbe.docx`                      |            783 mots | Brouillon                                                     |
| `Les concerts de l.docx`                     |            256 mots | Brouillon ; cadence des concerts à confirmer                  |

### Anomalies à traiter avant publication

- `Notre Histoire` décrit encore au futur un concert daté du 9 mai 2026, alors que le document a été modifié après cette date.
- Les sources alternent entre « Chœurs Byzantins » et « Assemblée des Chœurs Byzantins ».
- Plusieurs noms propres présentent des variantes orthographiques.
- `Organisation` finit par « Haut du formulaire » et « Bas du formulaire ».
- Le texte de Jérôme Cler contient des numéros de page parasites.
- Le document sur saint Jean Koukouzèle mentionne Wikipédia, conserve une référence `[1]` et présente des affirmations historiques contradictoires ou discutables.
- Rôles, effectifs, lieux, calendriers et pratiques régulières sont temporels et doivent recevoir une date de dernière vérification.
- Les noms `4. Organisation de l.docx` et `Les concerts de l.docx` sont tronqués ; l’import ne doit pas supposer un autre nom de fichier.

Tous les imports restent `draft` ou `review`. Aucun import DOCX ne publie automatiquement un contenu. La règle complète est définie dans [0002 — Flux éditorial et publication](decisions/0002-content-publication-workflow.md).

## Contenus manquants ou non validés

- document de la chorale bulgare ;
- contenus officiels de l’Académie et des parcours ;
- programmes, tarifs, dates, inscriptions ou certifications de formation ;
- agenda et événements futurs validés ;
- partenaires confirmés ;
- comptes et rapports financiers ;
- prestataire et URL officiels de don ;
- endpoints de contact et de newsletter ;
- mentions légales, confidentialité, cookies et déclaration d’accessibilité ;
- coordonnées et réseaux sociaux officiellement validés ;
- médias des chorales, responsables, répétitions, paroisses et archives ;
- traductions relues ;
- images sociales et informations de déploiement confirmées.

La chorale bulgare peut disposer d’une entrée structurelle `draft`, sans corps inventé, mais aucune route publique ne doit être générée.

## Risques prioritaires

1. **Historique** — métadonnées Git absentes et checkpoints impossibles tant que le dépôt n’est pas rétabli.
2. **Exécution** — toolchain Node/pnpm initialement absente.
3. **Droits** — photographies temporaires non publiables et autres droits média non confirmés.
4. **Contenu** — faits historiques, rôles, chiffres et coordonnées nécessitant validation.
5. **Conformité** — faux succès newsletter et faux parcours de don dans le prototype.
6. **Accessibilité** — focus, navigation mobile, ARIA et contrastes non testés automatiquement.
7. **Performance** — médias lourds et absence d’optimisation responsive.
8. **SEO** — métadonnées, sitemap, données structurées et stratégie de canonical absents.
9. **Exploitation** — aucune CI, aucun conteneur et aucune procédure de validation initiale.

## Architecture et migration retenues

### Fondation

- Astro 7 en sortie statique ;
- Node.js 24 et pnpm 11 ;
- TypeScript au niveau `strictest` ;
- Astro Content Collections avec schémas Zod ;
- CSS natif en cascade layers ;
- aucun framework client global ;
- JavaScript natif limité aux menus et interactions nécessaires ;
- images locales traitées par Astro `Image` ou `Picture`.

### Internationalisation

- français non préfixé et seul activé au lancement ;
- `fr`, `en`, `el`, `bg`, `ro`, `ar`, `sr`, `ru`, `ka` configurés ;
- aucune locale future visible sans traduction publiée ;
- `translationKey` stable ;
- `dir="rtl"` prévu pour l’arabe ;
- `hreflang` émis uniquement entre traductions publiées.

### SEO

Le socle doit centraliser titre, description, canonical, Open Graph, image sociale, robots et données structurées. `Organization`, `Article`, `Event` et `BreadcrumbList` ne doivent intégrer que des faits validés. La valeur de `PUBLIC_SITE_URL` pilote les URL absolues ; aucune valeur officielle n’est déduite du prototype.

### Déploiement

La sortie `dist/` reste indépendante de la plateforme. Un Dockerfile multi-stage construit le site avec Node.js 24 et pnpm 11, puis Nginx sert uniquement les fichiers statiques. Nginx doit fournir une vraie 404, la compression, un cache long pour les assets hashés et des headers raisonnables testés avant activation.

### Ordre de migration

1. conserver le prototype et ses actifs à la racine ;
2. créer la fondation Astro et la chaîne de qualité ;
3. mettre en place configuration, collections et statuts éditoriaux ;
4. construire tokens, typographies auto-hébergées, primitives et `BaseLayout` ;
5. reconstruire header, méga-menu, navigation mobile et footer avec tests clavier et axe ;
6. ajouter SEO global, 404, styleguide de développement et page d’accueil minimale ;
7. ajouter Docker et Nginx ;
8. importer ultérieurement les DOCX uniquement en brouillons ;
9. remplacer ou licencier les médias avant toute publication éditoriale.

## Validation attendue

Une fois la toolchain disponible et le scaffold créé :

```sh
pnpm format:check
pnpm lint
pnpm stylelint
pnpm check
pnpm test
pnpm test:e2e
pnpm build
```

Aucune de ces commandes n’était exécutable au moment de l’audit initial, faute de runtime et de manifeste. Leur réussite doit être rapportée uniquement après exécution réelle.
