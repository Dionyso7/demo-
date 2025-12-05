# Plan d'Optimisation Webflow - Nettoyage et Anti-Duplication

Ce plan vise à fusionner les ressources dupliquées, nettoyer le code mort et garantir un site performant avec un fichier CSS unique et un fichier JS unique.

## Phase 1 : Consolidation et Nettoyage CSS
**Objectif :** Un seul fichier CSS chargé par page (`css/final.css`).
1.  **Fusion des fichiers CSS :**
    -   Créer `css/final.css` en concaténant dans l'ordre :
        1.  `css/normalize.css`
        2.  `css/webflow.css`
        3.  `css/sophrologie-exemple.clean.css`
        4.  `css/reduced-motion.css`
        5.  `css/lite-animate.css`
    -   Cela garantit que les styles spécifiques (clean) écrasent les styles par défaut (webflow), et que les animations s'appliquent correctement.
2.  **Mise à jour HTML :**
    -   Remplacer toutes les références `<link rel="stylesheet">` dans les fichiers HTML (`index.html`, `about-us.html`, etc.) par un lien unique vers `css/final.css`.
3.  **Suppression :**
    -   Supprimer les anciens fichiers CSS (`webflow.css`, `sophrologie-exemple.clean.css`, etc.) une fois la fusion validée.

## Phase 2 : Consolidation et Nettoyage JS
**Objectif :** Un seul fichier JS chargé par page (`js/final.js`).
1.  **Fusion des fichiers JS :**
    -   Créer `js/final.js` en concaténant :
        1.  `js/webflow.slim.js` (Runtime principal optimisé)
        2.  `js/lite-animate.js` (Gestion des animations)
2.  **Mise à jour HTML :**
    -   Remplacer les références `<script>` en bas de page par un lien unique vers `js/final.js`.
3.  **Suppression :**
    -   Supprimer `js/webflow.slim.js` et `js/lite-animate.js`.

## Phase 3 : Nettoyage des Assets (Images)
**Objectif :** Supprimer les images non utilisées.
1.  **Inventaire :** Lister toutes les images dans `images/`.
2.  **Analyse d'usage :** Scanner tous les fichiers HTML, CSS et JS pour trouver les références à chaque image.
3.  **Nettoyage :** Supprimer les fichiers images qui ne sont jamais référencés dans le code.

## Phase 4 : Nettoyage HTML
**Objectif :** Code HTML propre et sans sections mortes.
1.  **Suppression de code mort :**
    -   Identifier et supprimer les gros blocs de code commentés.
    -   Rechercher et supprimer les sections avec `style="display:none"` permanent (si elles ne sont pas utilisées par des interactions JS).
2.  **Vérification des liens :** S'assurer que la navigation pointe vers les fichiers HTML corrects.

## Phase 5 : Vérification
1.  **Lancement serveur local :** Utiliser le serveur python déjà actif (port 8000).
2.  **Validation :** Vous pourrez vérifier via l'aperçu que le site fonctionne visuellement comme avant (navigation, animations, styles).
