---
name: "Mémoire de Session - Chœurs Byzantins"
description: "Résumé des tâches effectuées et du reste à faire pour l'application Astro, mis à jour après la lecture des exigences Nextcloud."
---

# Projet : Site web des Chœurs Byzantins (Astro)

## Lancement du projet
Le projet utilise `pnpm`. Pour le lancer lors de votre prochaine session, exécutez la commande suivante à la racine du projet (`/home/ulka/Bureau/Programmes/Choeur_Byzantins/choeurs-byzantins-v3`) :
```bash
source ~/.nvm/nvm.sh && nvm use 24.13.1 && pnpm dev
```
Le site sera alors accessible sur `http://localhost:4321`.

## Ce qui a été fait
- **Sessions précédentes** : Création des pages (`presse.md`, `contact-pro.md`, `comptes-rapports.md` en coquille vide, etc.) et intégration du bouton de "Don" au menu.
- **Session actuelle** : 
  - Lancement réussi de l'environnement Astro en tâche de fond.
  - Analyse complète des *Requirements* (via le lien Nextcloud fourni).
  - Repérage des textes sources des biographies des chefs de chœurs dans les fichiers existants.

## Ce qu'il reste à faire

### 1. Contenus à rédiger/assembler
- **Page "Direction générale / L'Association"** : Rédiger la présentation de l'association. 
  - *Objectifs à mentionner* : Continuer les concerts emblématiques et ouvrir une académie de chant (recrutement).
  - *À intégrer* : Les biographies des 4 chefs de chœurs (Teodor, Lambros, Hissnia, Vasile).
  - *Contrainte* : Inclure la phrase clé exacte : "Les Chœurs Byzantins de Paris transmettent le patrimoine oriental..."
- **Section "Nos comptes" (`comptes-rapports.md`)** : Remplacer le texte générique actuel par une explication concrète et transparente sur l'utilisation des dons ("sur quoi est dépensée la thune" -> financement des concerts et de l'académie).

### 2. Refonte complète du Design (Forme et visuel)
- **Charte graphique** : Passer le site aux couleurs du logo (**Or et Bleu**) à la place des anciennes couleurs.
- **Inspiration** : *L'Œuvre d'Orient*. Ton institutionnel, sérieux, culturel et patrimonial.
- **Médias** : Utiliser de très grandes images et vidéos pour les bannières.
- **Dons** : Mettre en évidence un bloc de dons très attractif.

### 3. Architecture et Tonalité
- **L'Académie** : S'assurer que le site se présente bien comme un "conservatoire vivant" et une "académie francophone" de chant byzantin.

## Préférences de l'utilisateur
- Procéder par **très petites étapes** (explications de chaque commande, attendre la validation avant de continuer).
- Le fichier `TODO.md` à la racine n'est plus la référence prioritaire ; se fier à cette mémoire de session pour la suite.
