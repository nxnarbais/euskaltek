# Euskaltek

Site vitrine en français de la boutique de Saint-Jean-Pied-de-Port, construit avec Astro.

## Développement

Avec Node.js 24 et npm, lancer `npm ci`, puis `npm run dev`.
Les pages sont dans `src/pages/`. Le menu et le pied de page sont dans `src/layouts/Layout.astro`.
Les horaires et coordonnées sont partagés dans `src/components/Visit.astro`.
Les 20 articles historiques sont conservés dans `src/posts/`. Le nom de fichier détermine l’adresse de chaque article.
Les photos et captures du site historique ont été converties en WebP dans `public/media/`.
Les nouvelles pages hors blog doivent être ajoutées à `src/pages/sitemap.xml.ts`.
Les styles sont dans `src/style.css`. Les polices et illustrations sont servies localement.

## Publication

Chaque envoi sur `main` publie le contenu statique de `dist` sur GitHub Pages.
Le workflow reprend le domaine et le chemin de base fournis par Pages.
Après un changement de domaine, relancer le workflow pour actualiser les chemins.

Pour vérifier une version locale, lancer `npm run build` puis `npm run preview`.
Avec Google Chrome installé, exécuter `node check.mjs http://localhost:4321/` et `node check-pages.mjs http://localhost:4321/` en adaptant le port à la prévisualisation.

## Photographie

[Photo du bureau par Nikolay (@beautyoftech)](https://unsplash.com/photos/9BuubT2lFKs), sous [licence Unsplash](https://unsplash.com/license). Les courbes et les pistes de circuit sont dessinées dans `src/components/Devices.astro`.
