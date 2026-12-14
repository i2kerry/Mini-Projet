# Maison — Home Décor

Application e-commerce front-end réalisée avec React et Vite à partir des wireframes et maquettes Figma du projet.

## Lancer le projet

```sh
npm install
npm run dev
```

Ouvre ensuite l’adresse locale affichée par Vite dans le terminal.

## Vérifier et préparer la version de production

```sh
npm run lint
npm run build
npm run preview
```

## Écrans et parcours

- Accueil
- Catalogue avec recherche, filtres et tri
- Détail d’un produit
- Panier avec modification des quantités
- Commande et confirmation simulées

Le parcours principal va de l’accueil jusqu’à la confirmation de commande. Les produits et le panier sont gérés localement dans le navigateur via `localStorage`. Aucun service de paiement ni backend n’est connecté.

## Structure de départ

- `src/App.jsx` : routes React, vues et composants de l’interface
- `src/App.css` : identité visuelle, mise en page et adaptation mobile
- `src/main.jsx` : point d’entrée React
- `index.html` : document HTML en français et métadonnées
