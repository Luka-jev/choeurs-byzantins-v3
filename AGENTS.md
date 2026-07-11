# AGENTS.md — Chœurs Byzantins

## Mission

Construire et maintenir le site officiel des Chœurs Byzantins, institution culturelle et pédagogique francophone dédiée à la transmission, à la pratique, à la recherche et au rayonnement du chant byzantin.

Le produit doit inspirer sérieux institutionnel, patrimoine vivant, transmission, excellence artistique, profondeur historique, ouverture culturelle et confiance.

Le site ne doit jamais ressembler à une landing page temporaire de concert, un template SaaS, un site paroissial générique, une copie de L’Œuvre d’Orient ou une collection monotone de cartes arrondies.

Lire avant toute modification :

- `docs/PROJECT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/QUALITY.md`
- `docs/ROADMAP.md`

## Méthode obligatoire

Avant une tâche importante :

1. Inspecter l’état réel du dépôt, les scripts et `git status`.
2. Lire les instructions imbriquées applicables au dossier modifié.
3. Donner un plan bref, les fichiers concernés, les risques et les commandes de validation.
4. Préserver le travail existant utile et éviter toute réécriture aveugle.
5. Implémenter par petites unités cohérentes.
6. Exécuter les validations pertinentes.
7. Corriger les erreurs avant de conclure.
8. Donner un bilan avec fichiers modifiés, choix, tests exécutés et limites.

Ne jamais affirmer qu’une fonctionnalité fonctionne sans l’avoir vérifiée.

## Stack de référence

Utiliser les versions stables compatibles au moment du scaffold, les verrouiller dans le lockfile et documenter les choix.

- Astro en sortie statique par défaut.
- TypeScript `strictest`.
- pnpm.
- Astro Content Collections avec schémas Zod.
- MDX uniquement si un contenu nécessite réellement des composants enrichis.
- CSS natif structuré : custom properties, cascade layers, styles globaux minimaux et styles de composants.
- Aucun framework client global.
- Images locales via Astro `Image` / `Picture`.
- Vitest, Playwright et axe.
- ESLint, Prettier avec plugin Astro, Stylelint.
- GitHub Actions pour lint, typecheck, tests et build.

Ne pas ajouter une dépendance de production sans vérifier que la plateforme ne couvre pas déjà le besoin, justifier son intérêt et évaluer son poids, sa maintenance et sa sécurité.

## Architecture

Respecter `docs/ARCHITECTURE.md`.

- Les contenus éditoriaux vivent dans les collections.
- Navigation, locales et réglages vivent dans `src/config/`.
- Les composants visuels ne connaissent pas les routes métier.
- Les pages restent minces.
- Aucun composant géant.
- Pas de duplication entre langues ou types de contenu.
- Aucun secret dans Git ou le code client.

## Design et UX

Appliquer `docs/PROJECT_SPEC.md`.

- Composition éditoriale, institutionnelle et photographique.
- Bleu nuit, ivoire, blanc et accents dorés.
- Or utilisé avec retenue.
- Titres serif, interface sans-serif.
- Grands visuels, règles fines, rythme vertical généreux.
- Coins droits ou peu arrondis, pas de « card soup ».
- Responsive mobile-first.
- États hover, focus, active et disabled cohérents.
- Motion discrète et respect de `prefers-reduced-motion`.

Aucune photographie distante en production. Tout média temporaire doit être marqué et facilement remplaçable.

## Accessibilité

Cible WCAG 2.2 AA :

- HTML sémantique, un seul `h1`, hiérarchie cohérente ;
- lien d’évitement ;
- navigation clavier complète ;
- focus visible ;
- boutons pour les actions, liens pour la navigation ;
- menus correctement annoncés ;
- contrastes suffisants ;
- zoom 200 % sans perte fonctionnelle ;
- textes alternatifs éditoriaux ;
- `lang` et `dir` corrects ;
- aucun carrousel automatique, aucun média lancé automatiquement.

## Performance

Objectifs :

- Lighthouse Performance >= 90 mobile ;
- Accessibility, Best Practices et SEO >= 95 ;
- LCP <= 2,5 s ; CLS <= 0,1 ; INP <= 200 ms.

Règles :

- zéro JavaScript client par défaut sur les pages éditoriales ;
- aucune bibliothèque d’animation globale ;
- images responsive AVIF/WebP avec dimensions connues ;
- hero optimisé sans vidéo lourde au lancement ;
- polices auto-hébergées ;
- aucun script tiers avant consentement lorsqu’il est requis.

## Contenu

Les DOCX fournis sont la source éditoriale initiale. Conserver noms propres, accents, citations, structure, intention et nuances culturelles/spirituelles.

Ne jamais :

- inventer partenaire, chiffre financier, date, adresse, responsable ou rôle ;
- transformer une ambition en fait accompli ;
- publier un contenu « source Wikipédia » sans réécriture et vérification ;
- présenter une affirmation historique contestable comme certaine.

Les informations non validées restent `draft` ou `review`. Le document bulgare manque : la page reste non publiée.

## Internationalisation

- Français : locale par défaut et seule locale activée au lancement.
- Architecture prévue pour `fr`, `en`, `el`, `bg`, `ro`, `ar`, `sr`, `ru`, `ka`.
- Ne pas afficher une langue sans traduction publiée.
- Utiliser une `translationKey` stable.
- Prévoir RTL pour l’arabe.
- Générer `hreflang` uniquement pour les traductions publiées.

## SEO

Chaque page publiée : titre unique, description, canonical, Open Graph, image sociale, sitemap et breadcrumbs si pertinent.

JSON-LD : `Organization`, `Event`, `Article` et `BreadcrumbList` selon le type. Ne jamais inclure une information non validée.

## Sécurité, vie privée et conformité

- Aucun paiement traité directement : prestataire externe officiel.
- Aucun secret dans `PUBLIC_*`.
- Validation et assainissement côté serveur si backend.
- Anti-spam et limitation de débit pour formulaires.
- CSP documentée.
- Analytics respectueux de la vie privée.
- Pas de Google Fonts distant en production.
- Prévoir mentions légales, confidentialité, cookies, crédits et accessibilité.

## Services externes

Centraliser les adaptateurs :

- `PUBLIC_DONATION_URL`
- `CONTACT_FORM_ENDPOINT`
- `NEWSLETTER_ENDPOINT`
- `PUBLIC_SITE_URL`

En absence de configuration, ne jamais simuler un succès.

## Tests obligatoires

Avant validation :

- `pnpm format:check`
- `pnpm lint`
- `pnpm stylelint`
- `pnpm check`
- `pnpm test`
- `pnpm test:e2e` selon le périmètre
- `pnpm build`

E2E minimal : accueil desktop/mobile, méga-menu clavier, navigation mobile, pages principales, formulaire succès/erreur simulés, absence d’erreurs console, axe, 404.

## Git

- Ne jamais écraser des modifications utilisateur non commitées.
- Aucune commande destructive sans accord explicite.
- Commits petits et Conventional Commits.
- Ne pas mélanger refonte visuelle, migration de contenu et infrastructure.
- Mettre à jour documentation et tests avec le comportement.
- Ignorer `~$...`, secrets, build et médias sources massifs.

## Définition de terminé

Une tâche est terminée si le comportement existe, le responsive et le clavier fonctionnent, le contenu est sourcé, les erreurs sont traitées, les tests passent, le build passe, la documentation est mise à jour et le diff reste clair.
