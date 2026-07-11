# ADR 0002 — Flux éditorial et publication

- Statut : accepté
- Date : 11 juillet 2026
- Portée : import DOCX, collections, révision et internationalisation

## Contexte

Les DOCX de `content-source/docx/` sont les sources éditoriales initiales. Ils contiennent des textes utiles, mais aussi des ambitions, des informations temporelles, des incohérences de noms, des artefacts de traitement de texte et des affirmations historiques à vérifier.

Le document de la chorale bulgare manque. Les contenus officiels des formations, de l’Académie, des partenaires confirmés, des comptes, des services externes et de plusieurs pages légales ne sont pas disponibles.

Un import technique ne constitue donc jamais une validation éditoriale.

## Décision

### Source de vérité

- Les DOCX restent des sources archivées dans `content-source/` et ne sont jamais servis directement.
- Les contenus de production vivent dans Astro Content Collections.
- Git est la source de vérité du contenu édité et publié une fois un dépôt valide rétabli.
- Les noms propres, accents, citations, structure et intention des sources sont préservés.

### Statuts

Chaque entrée éditoriale possède un statut explicite :

- `draft` : contenu importé, incomplet ou non relu ;
- `review` : contenu nécessitant une vérification éditoriale, factuelle, juridique ou de droits ;
- `published` : contenu approuvé et autorisé à générer une route publique.

Les listings, routes dynamiques, sitemap, `hreflang` et contenus liés filtrent tous sur `status === "published"`.

Aucune transformation automatique, option de build ou date ne fait passer une entrée à `published`.

### Import DOCX

Le script d’import :

1. ignore tout fichier dont le nom commence par `~$` ;
2. extrait texte, titres, listes, citations et éventuels médias ;
3. normalise espaces, caractères parasites et artefacts de pagination ;
4. ne modifie pas silencieusement les noms propres ni les citations ;
5. ajoute `sourceDocument` et un statut initial `draft` ;
6. produit un rapport d’import ;
7. n’écrase jamais une entrée déjà éditée sans option explicite ;
8. ne publie jamais automatiquement.

Les corrections éditoriales substantielles sont traçables dans les notes de l’entrée ou dans la revue associée.

### Traitement des sources actuelles

- Le document de saint Jean Koukouzèle reste `review` en raison de sa mention de Wikipédia et de faits contradictoires ou contestables.
- Le texte de Jérôme Cler conserve son attribution et doit être traité comme publication ou page de référence après validation.
- Le discours fondateur conserve clairement son statut de citation et son auteur.
- Les effectifs, rôles, adresses, calendriers, responsables et pratiques régulières reçoivent une date de dernière vérification.
- Les ambitions de l’Académie, des formations, de la recherche et des partenariats restent formulées comme projets.
- La chorale bulgare reste non publiée. Une entrée structurelle `draft` peut exister sans corps inventé.

### Partenaires et données sensibles

Les partenaires utilisent le statut `confirmed`, `prospective` ou `historic`.

- Seuls les partenaires `confirmed` apparaissent comme partenaires actuels.
- Un partenaire envisagé n’est jamais présenté comme acquis.
- Aucun montant, pourcentage, avantage fiscal, membre du bureau, adresse, rôle ou relation institutionnelle n’est déduit du prototype.
- Les comptes et rapports restent absents tant que les données officielles ne sont pas reçues.

### Traductions

Chaque traduction partage un `translationKey` stable et possède son propre statut.

- Le français est la seule locale activée au lancement.
- Une locale n’est activée que lorsque ses pages essentielles sont traduites, relues et publiées.
- Une traduction absente ou en brouillon ne génère ni lien de langue ni `hreflang`.
- La direction RTL est portée par la configuration de locale et non par le contenu individuel.

### SEO et données structurées

Les métadonnées et JSON-LD sont dérivés uniquement des champs validés de l’entrée publiée. Les brouillons et contenus en revue ne sont ni indexés, ni inclus au sitemap, ni exposés dans des données structurées publiques.

## Conséquences

### Positives

- aucune publication accidentelle issue d’un import ;
- distinction visible entre contenu reçu, contenu vérifié et contenu public ;
- conservation de la provenance des textes ;
- traitement cohérent des traductions et partenaires prospectifs ;
- fonctions de listing, SEO et i18n déterministes et testables.

### Contraintes

- une revue humaine reste obligatoire ;
- les pages manquantes peuvent rester absentes pendant plusieurs phases ;
- une architecture complète ne justifie pas l’affichage d’un contenu incomplet ;
- toute mise à jour d’un fait temporel doit actualiser sa date de révision.

## Critères de publication

Une entrée ne devient `published` que si :

- son contenu est approuvé ;
- ses noms propres et faits sensibles sont vérifiés ;
- ses citations et attributions sont exactes ;
- ses médias ont des droits, crédits, dimensions et textes alternatifs validés ;
- son titre, sa description et son canonical sont définis ;
- sa route ne crée pas de lien cassé ;
- les tests et le build concernés passent réellement.
