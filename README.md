# ma-collection-couteaux
# 🔪 Ma Collection de Couteaux

Une application web progressive (PWA) pour cataloguer ta collection de couteaux de voyage.

## ✨ Fonctionnalités

- 📸 **Photos** - Ajoute une photo de chaque couteau
- 🌍 **Localisation** - Ville et pays d'achat
- ✈️ **Voyage** - Note l'occasion ou le voyage
- 📅 **Date** - Date d'achat
- 💰 **Prix** - Discret mais présent
- 📦 **Rangement** - Où est stocké le couteau
- ❌ **Statut** - Marque les couteaux perdus
- 🔍 **Filtres** - Filtre par pays
- 📱 **Installable** - Fonctionne comme une vraie app sur téléphone
- 🔒 **100% local** - Aucun serveur, tes données restent sur ton appareil

## 🚀 Déploiement GRATUIT sur GitHub Pages

### Étape 1 : Créer un compte GitHub (si pas déjà fait)
1. Va sur https://github.com
2. Clique "Sign up" et crée un compte gratuit

### Étape 2 : Créer un nouveau repository
1. Clique sur le "+" en haut à droite → "New repository"
2. Nom : `ma-collection-couteaux` (ou ce que tu veux)
3. Mets-le en **Public** (obligatoire pour GitHub Pages gratuit)
4. Coche "Add a README file"
5. Clique "Create repository"

### Étape 3 : Uploader les fichiers
1. Dans ton nouveau repo, clique "Add file" → "Upload files"
2. Glisse tous les fichiers de ce dossier :
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
3. Clique "Commit changes"

### Étape 4 : Activer GitHub Pages
1. Va dans "Settings" (onglet en haut)
2. Dans le menu à gauche, clique "Pages"
3. Sous "Source", sélectionne "Deploy from a branch"
4. Sous "Branch", sélectionne "main" et "/ (root)"
5. Clique "Save"

### Étape 5 : Accéder à ton app
Après quelques minutes, ton app sera disponible à :
```
https://TON-USERNAME.github.io/ma-collection-couteaux/
```

## 📱 Installer sur téléphone

### iPhone (Safari)
1. Ouvre l'URL dans Safari
2. Appuie sur le bouton "Partager" (carré avec flèche)
3. Choisis "Sur l'écran d'accueil"
4. Confirme en appuyant "Ajouter"

### Android (Chrome)
1. Ouvre l'URL dans Chrome
2. Tu verras une bannière "Installer" en bas
3. Ou : Menu (3 points) → "Installer l'application"

## 💾 Sauvegarde des données

Tes données sont stockées **localement** sur ton appareil dans IndexedDB.

⚠️ **Important** : Si tu effaces les données du navigateur ou réinstalles l'app, tes données seront perdues !

### Pour sauvegarder (optionnel)
Tu peux ajouter une fonction d'export/import. Demande-moi si tu veux que je l'ajoute !

## 🛠 Personnalisation

Tu peux modifier les couleurs dans le fichier `index.html`, section `:root` :

```css
:root {
    --bg-deep: #1a1612;        /* Fond principal */
    --accent-gold: #c9a962;     /* Couleur accent dorée */
    --accent-copper: #b87333;   /* Couleur accent cuivre */
    /* ... */
}
```

## 📄 Licence

Utilisation personnelle libre. Fait avec ❤️ pour ta collection.
