# Euskaltek

Site vitrine en français de la boutique de Saint-Jean-Pied-de-Port, construit avec Astro.

## Développement

Avec Node.js 24 et npm, lancer `npm ci`, puis `npm run dev`.
La page, les prestations et les horaires se trouvent dans `src/pages/index.astro`.
Les styles sont dans `src/style.css`. Les polices et illustrations sont servies localement.

## Publication

Chaque envoi sur `main` publie le contenu statique de `dist` sur GitHub Pages.
Le workflow reprend le domaine et le chemin de base fournis par Pages.
Après un changement de domaine, relancer le workflow pour actualiser les chemins.

Pour vérifier une version locale, lancer `npm run build` puis `npm run preview`.
Avec Google Chrome installé, exécuter `node check.mjs http://localhost:4321/` en adaptant le port à la prévisualisation.

## Photographie

[Photo du bureau par Nikolay (@beautyoftech)](https://unsplash.com/photos/9BuubT2lFKs), sous [licence Unsplash](https://unsplash.com/license). Les courbes et les pistes de circuit sont dessinées dans `src/components/Devices.astro`.
