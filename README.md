# Applications pour l’enseignement à la MELH des Loges

Portail statique HTML/CSS/JavaScript, sans dépendance, serveur d'application ni base de données.

## Installation

- Décompresser l'archive dans un dossier et copier tous les fichiers et sous-dossiers extraits à la racine du dépôt GitHub.
- Dans Settings → Pages, choisir Deploy from a branch, branche `main`, dossier `/ (root)`, puis Save. Aucun workflow GitHub Actions n'est nécessaire.
- Sur OVH, déposer les mêmes fichiers et dossiers dans la racine web du sous-domaine.
- En local, ouvrir `index.html` dans un navigateur. Pour un comportement identique à l'hébergement, lancer `python -m http.server 8000` dans le dossier, puis ouvrir `http://localhost:8000`.

## Organisation

- `index.html` : en-tête, navigation, zone de présentation.
- `menus.js` : catalogue des menus, sous-menus, URL et pages de présentation.
- `app.js` : navigation, survol, clavier et affichage des pages.
- `style.css` : présentation du portail.
- `presentations/` : une page HTML indépendante pour chaque entrée et l'accueil ; `presentation.css` est partagé par toutes les pages.

## Ajouter une application

Dans `menus.js`, ajouter un objet au tableau `children` de la rubrique voulue, par exemple :

```js
{ id: 'nouvelle-application', title: 'Nouvelle application', icon: 'grid',
  page: 'presentations/nouvelle-application.html', url: 'https://exemple.fr/' }
```

Créer la page `presentations/nouvelle-application.html` en copiant une page existante. Modifier son titre, son texte, son illustration et le lien du bouton. Pour créer un sous-menu, remplacer `url` par `children: [...]`. Les identifiants doivent être uniques. Les cartes des pages de rubrique sont facultatives et se modifient dans les pages HTML correspondantes. Les liens externes s'ouvrent dans un nouvel onglet.
