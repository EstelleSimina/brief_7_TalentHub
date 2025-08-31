# TalentHub

## Description

TalentHub est une application web pour les employeurs à la recherche de talents.  
Elle pose les bases d’un site de petites annonces permettant de publier et consulter des offres.  
Actuellement, seules les fondations et l’affichage des annonces sur la page d’accueil sont implémentés. Les pages de détail, création et édition d’annonces restent à développer.

---

## Avancement

- **Fondations du projet :**
  - Squelette Node.js + Express + TypeScript
  - Router → Controller → Vue validé avec `res.send`
  - Versionnement GitHub

- **Page d’accueil :**
  - Passage de `send` à `render` avec EJS
  - Style CSS/SCSS minimal
  - Composant EJS pour le header
  - Approche mobile first

- **Page de liste des annonces :**
  - Import et affichage des données dans le contrôleur
  - Boucle EJS pour afficher les annonces
  - Chaque annonce est cliquable (redirection vers la page de détail à venir)

---

## Fonctionnalités prévues

- **Page détail annonce** : récupération et affichage d’une annonce via paramètre dynamique  
- **Création d’annonce** : formulaire, validation Zod, ajout à la liste  
- **Édition d’annonce** : formulaire prérempli, validation, mise à jour des données  

---

## Technologies

- **Backend** : Node.js, Express.js, TypeScript, Zod  
- **Frontend** : EJS, CSS  

---

## Installation

```bash
# Installer les dépendances du projet
npm install

# Lancer le projet en développement
npm run dev

# Démarrer l'application
npm start
```

---
## Structure du projet

```
brief_7_TalentHub/
│
├─ controllers/             # Logique des routes
├─ libs/                    # Classes et types (Controller)
├─ public/                  # CSS
├─ routes/                  # Définition des routes 
├─ data/                    # Code source
│   └─ data/                # Données d’exemple
└─ views/                   # Templates EJS
    │─pages                 # Pages complètes
    └─partials              # Composants réutilisables (header, footer, etc.)
    
```

