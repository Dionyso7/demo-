## Analyse de Performance Mobile (Low Tier)

J'ai identifié deux goulots d'étranglement majeurs qui paralysent les performances sur les appareils mobiles peu puissants :

### 1. Script Bloquant Massif (1.9 Mo)
-   **Problème :** Le fichier `js/webflow.js` pèse **1.9 Mo**. C'est énorme. Actuellement, il est chargé de manière "bloquante" à la fin du `<body>`.
-   **Conséquence :** Sur un mobile bas de gamme, le navigateur "gèle" pendant le téléchargement et l'analyse de ce fichier avant de rendre la page interactive.
-   **Solution :** Ajouter l'attribut `defer` aux scripts JS. Cela permet au navigateur de continuer à afficher la page pendant que le script se charge en arrière-plan, et de ne l'exécuter qu'une fois le HTML prêt.

### 2. Image Lourde non optimisée
-   **Problème :** L'image `images/Cta-Img.jpg` (455 Ko) est utilisée dans la section "Get Started" de `home.html`, alors qu'une version WebP optimisée (80 Ko) existe (`images/Cta-Img.webp`).
-   **Conséquence :** Surcoût inutile de ~370 Ko de données mobiles.
-   **Solution :** Remplacer les références `.jpg` par `.webp` dans le code HTML.

### Plan d'Action Proposé

Je vais appliquer ces corrections sur **toutes les pages HTML** du site (`home.html`, `about-us.html`, `sessions.html`, etc.) pour une cohérence totale :

1.  **Optimisation des Images :** Remplacer `Cta-Img.jpg` par `Cta-Img.webp` (et ses variantes responsive).
2.  **Déferrement du Javascript :** Ajouter `defer` aux balises `<script>` chargeant jQuery et `webflow.js`.

Ces modifications sont purement techniques et n'ont **aucun impact visuel**, mais amélioreront drastiquement la fluidité sur mobile.
