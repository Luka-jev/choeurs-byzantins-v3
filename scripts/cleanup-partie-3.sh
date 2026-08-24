#!/usr/bin/env bash

set -euo pipefail

old_page="src/content/pages/fr/nous-connaitre/nos-comptes.md"

if [[ -f "$old_page" ]]; then
  rm "$old_page"
  printf '✓ Ancienne page supprimée : %s\n' "$old_page"
else
  printf '• Ancienne page déjà absente : %s\n' "$old_page"
fi

rm -rf .astro dist

printf '✓ Cache Astro et ancien build supprimés\n'
printf '\nLance maintenant :\n'
printf '  pnpm format\n'
printf '  pnpm check\n'
printf '  pnpm test\n'
printf '  pnpm build\n'
