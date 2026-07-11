# Qualité, sécurité et exploitation

## Scripts attendus

```json
{
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "check": "astro check",
  "lint": "eslint .",
  "stylelint": "stylelint \"src/**/*.{css,astro}\"",
  "format": "prettier --write .",
  "format:check": "prettier --check .",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "test:e2e:ui": "playwright test --ui",
  "content:import": "tsx scripts/import-docx.ts",
  "content:audit": "tsx scripts/audit-content.ts",
  "links:audit": "tsx scripts/audit-links.ts",
  "ci": "pnpm format:check && pnpm lint && pnpm stylelint && pnpm check && pnpm test && pnpm build"
}
```

Adapter aux outils réellement installés, mais conserver `pnpm ci`.

## CI

Pull request : installation figée, format, lint, CSS lint, Astro check, unit tests, build, Playwright Chromium, artefacts en cas d’échec.

Release : Chromium, Firefox, WebKit, Lighthouse, liens, dépendances, artefact de déploiement.

## Variables

```dotenv
PUBLIC_SITE_URL=https://www.choeursbyzantins.fr
PUBLIC_DONATION_URL=
CONTACT_FORM_ENDPOINT=
NEWSLETTER_ENDPOINT=
ANALYTICS_DOMAIN=
```

Valider les variables. Ne jamais exposer un secret.

## Headers

À tester avant activation : CSP, Referrer-Policy, X-Content-Type-Options, Permissions-Policy, HSTS après HTTPS stable, COOP selon intégrations.

Ne pas copier une CSP qui casse les intégrations.

## Don

- Redirection vers un prestataire HTTPS.
- Aucune carte ne transite par le site.
- Destination externe clairement indiquée si nécessaire.
- Mentions fiscales uniquement après validation juridique.

## Contact

- Labels visibles.
- Résumé d’erreur et erreurs liées aux champs.
- Validation serveur obligatoire si backend.
- Honeypot ou Turnstile.
- Rate limiting.
- Pas de contenu sensible dans les logs.

## Sauvegarde

- Git = source de vérité du code et contenu publié.
- Originaux média sauvegardés séparément.
- Releases taguées.
- Rollback documenté.

## Release checklist

- contenus approuvés ;
- aucune locale vide ;
- liens et CTA vérifiés ;
- formulaires testés en préproduction ;
- sitemap/robots ;
- favicon/manifest/Open Graph ;
- 404 ;
- clavier et lecteur d’écran sur parcours critiques ;
- performance avec vrais médias ;
- mentions légales ;
- sauvegarde et rollback.
