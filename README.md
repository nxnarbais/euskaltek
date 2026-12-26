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

## Publier depuis le Mac de la boutique

Ouvrir **Publier.command** dans le dossier du site. La fenêtre Terminal doit rester ouverte pendant la séance. Utiliser le formulaire pour ajouter, modifier ou retirer une actualité en français, ou saisir une journée de fermeture. Cliquer sur « Publier les modifications » puis confirmer. Les contrôles automatiques précèdent la mise en ligne. Fermer le serveur local avec Ctrl+C dans Terminal.

Cet éditeur utilise Node.js et la session GitHub CLI du Mac, avec accès en écriture à nxnarbais/euskaltek. Il lit le document publié depuis la branche main et modifie uniquement src/data/shop.json. En cas de conflit, actualiser la page et reprendre les changements. Avant de développer après une publication, synchroniser la branche locale avec git pull --ff-only. Pour une simulation sans écriture distante, exécuter npm run editor -- --demo et ouvrir http://127.0.0.1:48216/.

## Langues et horaires

Les textes partagés suivent l’ordre français, anglais, espagnol, basque dans src/catalog.ts et les composants. Les archives conservent leur texte original. Les horaires proviennent de la fiche de contact Euskaltek. Mettre à jour src/hours.mjs et src/components/Visit.astro ensemble en cas de changement permanent. Les jours fériés français des trois années civiles à partir de la compilation sont indiqués comme à confirmer. Les fermetures annoncées ont priorité.

## Contrôles de publication

Le workflow teste les liens locaux, les images, les ancres, la largeur des pages, les interactions, les horaires et un échantillon de pages avec axe. Les seuils de poids et de temps de chargement servent à détecter une régression sur serveur local. Ils ne mesurent pas la connexion des visiteurs réels.
