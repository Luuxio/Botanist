# Reproduction du site Botanist Restaurant

## Description

Ce projet est une **reproduction fidèle du site [Botanist Restaurant](https://www.botanistrestaurant.com/)**.  
L’objectif était de recréer le design, la mise en page et les effets visuels du site original en **HTML, CSS et JavaScript**, tout en respectant les particularités et animations observées.

Le projet inclut :

-   Une **image de fond pleine page** avec un **logo central** et un **titre superposé**.
-   Une **navbar transparente et sticky** avec menu burger responsive et effets de survol.
-   Un **menu latéral animé** avec overlay semi-transparent.
-   Des sections dynamiques avec **effets hover sur les images**, **split sections** et **text overlay**.
-   Une **modal d’accueil** avec contenu et image.
-   Des effets de **fade-in au scroll** pour les textes.
-   Une section **parallax** sur certaines images.
-   Une structure **responsive**, adaptée aux tablettes et mobiles.

## Technologies utilisées

-   **HTML5** pour la structure du site
-   **CSS3** pour le style et les animations
    -   `position: sticky` et `fixed` pour les éléments flottants
    -   Effets `hover`, `fade-in`, et `transform`
    -   `backdrop-filter` et opacité pour les overlays
-   **JavaScript** pour la modal et le menu burger interactif
-   **Responsive design** avec media queries pour mobiles et tablettes

## Structure du projet

```
/project-root
│
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js
└─ img/
   ├─ botanist_back.jpg
   ├─ HeroLogo.png
   └─ ... autres images
```

## Usage

1. Cloner le dépôt ou télécharger les fichiers.
2. Ouvrir `index.html` dans un navigateur moderne.
3. Interagir avec le menu burger, les sections scrollables et la modal d’accueil.

## Remarques

-   Cette reproduction est **à but éducatif et de pratique**.
-   Les images et contenus proviennent du site original et sont utilisés uniquement pour l'exemple visuel.
