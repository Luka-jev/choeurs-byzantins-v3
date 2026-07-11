# ADR 0003 — Prototype historique et médias

- Statut : accepté
- Date : 11 juillet 2026
- Portée : conservation du prototype, migration visuelle et droits média

## Contexte

Le dépôt initial contient une maquette statique riche dans `index.html`, `assets/css/main.css` et `assets/js/main.js`. Elle matérialise une direction éditoriale utile, mais comporte aussi une architecture monolithique, des interactions incomplètes, des contenus non validés et des comportements interdits pour la production.

Les photographies de la basilique sont des médias temporaires provenant, selon `CREDITS.md`, d’une page éditoriale Cestee. Le logo et l’affiche du concert proviennent du site existant de l’association, mais leurs originaux et leurs droits ne sont pas documentés dans le dépôt. `content-source/media-originals/` est vide.

## Décision

### Conservation du prototype

Le prototype reste conservé à la racine pendant les phases 0 à 2 :

- `index.html` ;
- `assets/css/main.css` ;
- `assets/js/main.js` ;
- `assets/img/` ;
- `favicon.png` ;
- `CREDITS.md` ;
- le `README.md` initial tant que sa migration n’est pas terminée.

Cette conservation évite une suppression irréversible alors que l’historique Git initial est inaccessible. Le prototype n’est toutefois pas une source de production et ne doit pas être copié dans `public/` ni inclus dans la sortie `dist/`.

La présence d’un `index.html` à la racine sert de référence hors du graphe de pages Astro. La page publique est construite dans `src/pages/index.astro`.

### Ce qui peut inspirer le nouveau shell

- palette générale bleu nuit, ivoire et or ;
- rythme vertical généreux ;
- hiérarchie serif/sans-serif ;
- utility bar, navigation institutionnelle, méga-menu et footer ;
- compositions éditoriales et photographiques ;
- angles droits, règles fines et or utilisé comme accent ;
- principe d’un panneau mobile plein écran.

Ces éléments sont reconstruits avec les tokens de `PROJECT_SPEC.md`, des composants bornés et des tests. Aucun gros bloc HTML, CSS ou JavaScript n’est transplanté tel quel.

### Ce qui ne doit pas être migré

- chargement distant de Google Fonts ;
- faux succès de newsletter ;
- lien générique et montants fictifs de don ;
- locales futures visibles ;
- liens `#` présentés comme fonctionnalités ;
- coordonnées ou identifiants administratifs non validés ;
- animation globale de révélation ;
- modèle ARIA incomplet des onglets de don ;
- gestion du focus incomplète des menus ;
- photographies temporaires de la basilique.

### Politique média

Les trois fichiers suivants sont non publiables en l’état :

- `assets/img/basilica-hero.webp` ;
- `assets/img/basilica-rose-window.webp` ;
- `assets/img/basilica-stained-glass.webp`.

Ils restent uniquement attachés au prototype de référence et ne sont pas importés dans `src/assets/`.

Le logo, le favicon et l’affiche du concert sont également exclus de la publication définitive tant que leur provenance, leurs droits d’utilisation et, lorsque nécessaire, leurs originaux ne sont pas confirmés. Leur présence dans le prototype ou sur un site existant ne vaut pas autorisation documentée.

Un média destiné à la publication doit disposer de :

- fichier source ou original identifié ;
- droit d’utilisation confirmé ;
- auteur ou crédit ;
- légende si nécessaire ;
- texte alternatif éditorial ou statut décoratif justifié ;
- dimensions et ratio ;
- point focal si le recadrage varie ;
- statut de publication.

Les originaux restent dans `content-source/media-originals/` ou dans une sauvegarde éditoriale appropriée et ne sont pas servis directement. Les dérivés publiés sont importés dans `src/assets/` et traités par Astro `Image` ou `Picture`. Aucune photographie distante n’est utilisée en production.

### Performance et SEO média

- Les dimensions sont connues au build afin d’éviter le CLS.
- Les images photographiques reçoivent des variantes AVIF et WebP adaptées aux tailles d’affichage.
- Le hero est optimisé pour le LCP et ne dépend pas d’une vidéo lourde.
- Les images hors écran utilisent un chargement différé lorsque pertinent.
- L’image Open Graph est locale, validée et distincte d’un média temporaire.
- Les crédits restent accessibles depuis la page concernée ou la page de crédits.

## Conséquences

### Positives

- aucune perte du travail visuel initial ;
- séparation claire entre référence et production ;
- réduction du risque de publier un média sans droits ;
- shell reconstruit selon les exigences d’accessibilité et de performance ;
- migration progressive possible même sans historique Git initial.

### Contraintes

- deux implémentations coexistent temporairement dans l’espace de travail ;
- le prototype racine ne doit pas être confondu avec la sortie Astro ;
- des médias de remplacement sont nécessaires avant la homepage finale ;
- logo et affiche restent provisoires tant que leurs droits et originaux ne sont pas confirmés.

## Condition de réexamen

L’archivage ou la suppression ultérieure du prototype ne peut être décidé qu’après :

1. rétablissement d’un historique Git fiable ;
2. validation du shell Astro sur desktop et mobile ;
3. confirmation que les intentions visuelles utiles ont été documentées ;
4. validation clavier, axe, performance et build ;
5. accord explicite sur le traitement des anciens fichiers.
