#!/usr/bin/env bash

set -euo pipefail

old_accounts="src/content/pages/fr/nous-connaitre/nos-comptes.md"

if [[ -f "$old_accounts" ]]; then
  rm "$old_accounts"
  printf '✓ Ancienne page supprimée : %s\n' "$old_accounts"
else
  printf '• Ancienne page déjà absente : %s\n' "$old_accounts"
fi

rm -rf dist .astro

printf '\nMigration de l’arborescence appliquée.\n'
printf 'Lance maintenant : pnpm format && pnpm check && pnpm ci\n'
