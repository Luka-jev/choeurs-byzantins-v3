# 📋 Tâches restantes - Chœurs Byzantins (v3)

*Fichier de suivi généré suite à nos conversations pour ne rien oublier lors des prochaines sessions. Ce fichier fait office de "mémoire".*

## ✅ Ce qui a été fait

### 1. Configuration et Bases
- [x] Lancement de l'environnement de développement avec Node.js (Astro sur le port 4321).
- [x] Blocage de sites indésirables retiré de `/etc/hosts`.
- [x] Lancement du serveur de développement sur le port 4321 en basculant spécifiquement sur Node.js v24 (via `nvm`).

### 2. Création de pages de contenu
- [x] Création des pages : **Comptes & rapports**, **Recherche**, **Publications**, **Presse / Ils parlent de nous**, **Contact Pro**.
- [x] Mise à jour dynamique du menu du site (`routes.ts` et `site-sections.ts`).

### 3. Design et Identité (Style "L'Œuvre d'Orient")
- [x] Refonte de la typographie (`typography.css`) : espacements, interligne 1.75, look institutionnel.
- [x] Les couleurs de base (Bleu & Or) ont été validées.
- [x] Pas de pop-up agressif pour les dons, approche plus intégrée.
- [x] Correction typographique : ajout d'espaces insécables (`&nbsp;`) sur les pages de contenu pour éviter les pourcentages isolés en fin de ligne.

### 4. Intégration du document Mécénat & Sponsoring (PDF)
- [x] **Accueil (`index.astro`)** : Ajout d'une section "En quelques chiffres".
- [x] **Devenir Mécène (`/nous-soutenir/devenir-mecene`)** : Création de la page (arguments, grille, fiscalité). Formatage sobre.
- [x] **Faire un don (`/nous-soutenir/faire-un-don`)** : Concept de l'impact et cadre fiscal.
- [x] **Partenaires (`/nous-connaitre/nos-partenaires`)** : Liste classée par ordre alphabétique.

### 5. Hébergement & Dépôt
- [x] Initialisation du dépôt Git local et premier commit de préparation.
- [x] Connexion et envoi du code sur le dépôt distant : `https://github.com/Luka-jev/choeurs-byzantins-v3.git`.
- [x] Déploiement automatisé (CI/CD) mis en place sur Vercel à partir du dépôt GitHub.

## ⏳ Ce qu'il reste à faire / Repoussé

### 1. Intégration des retours de l'équipe (À FAIRE)
- [x] **Événements (Agenda)** : Ajout du "Forum des associations" (samedi 6 septembre) et de la "Fête de l'association" (samedi 3 octobre). Attente de la date du prochain concert.
- [ ] **HelloAsso (Dons & Adhésions)** : En octobre, lorsque l'association "Amis des chœurs Byzantins" aura son HelloAsso, il faudra mettre à jour la page des dons pour intégrer le lien.
- [ ] **Configuration du Menu** : Dans `src/config/site-sections.ts`, passer le statut de la page "Devenir mécène" de `placeholder` à `published`.

### 2. Contenus en attente (BLOQUÉ)
- [ ] **Médias visuels (Photos/Vidéos)** : En attente du retour de Loïc Lagarde pour intégrer les grandes bannières du site.
- [ ] **Comptes** : Repoussé à plus tard. On utilisera très probablement les comptes des "Amis des chœurs Byzantins" quand il y aura matière à déclarer.

### 3. Pages manquantes à créer (Placeholders)
*(Les liens existent dans le menu mais les fichiers Markdown ne sont pas encore créés)*
- [ ] **École des Chœurs Byzantins** : Parcours de formation, Socle commun, Spécialisations (langues), Cycles pédagogiques, Certifications, Stages & masterclasses, Pôle jeunesse, Témoignages.
- [ ] **Événements** : Résidences artistiques, Conférences & rencontres.
- [ ] **Nous soutenir** : Devenir partenaire, Devenir bénévole.
- [ ] **Activités liturgiques** : Rejoindre une chorale.

### 4. Évolutions possibles
- [ ] **Bloc Dons** : Mettre en place un encart "Dons" très visuel et mis en avant (sans pop-up) sur des pages stratégiques.

### 5. Journal de session (Derniers échanges)
- **Multilinguisme** : Test de configuration du sélecteur de langues (anglais, grec, bulgare, roumain, arabe/antioche, serbe). Annulé à la demande de l'utilisateur pour conserver la version francophone actuelle.
- **Hébergement** : Présentation des stratégies de déploiement (plateformes statiques comme Netlify/Vercel ou hébergement classique via le `Dockerfile` inclus).

---
*Agent : Vous pouvez relire ce fichier pour reprendre exactement là où nous nous sommes arrêtés, en gardant en tête les préférences de design (sobre, pas d'emojis, typographie institutionnelle, bleu et or) et le statut des contenus manquants.*
