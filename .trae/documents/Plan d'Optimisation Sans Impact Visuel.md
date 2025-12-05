## Nouvelle Audit d'Optimisation (Impact Zéro sur le Layout)

Suite à votre demande, j'ai effectué une nouvelle analyse ciblée pour trouver des améliorations techniques sans aucun risque visuel. Voici les actions proposées :

### 1. Optimisation du LCP (Largest Contentful Paint)
-   **Problème identifié :** L'image principale (`Hero-Img.webp`) dans `home.html` possède l'attribut `loading="lazy"`. Cela retarde son affichage et pénalise les performances (score LCP).
-   **Action :** Changer `loading="lazy"` en `loading="eager"` pour cette image spécifique.
-   **Impact :** Aucun changement visuel, chargement plus rapide de la page d'accueil.

### 2. Nettoyage des Polices (Fonts)
-   **Problème identifié :** Le fichier lourd `fa-solid-900.ttf` (394 Ko) est chargé via CSS, mais la classe `.footer-media` (qui semble utiliser une police d'icônes) n'utilise pas explicitement `Fa Solid 900` dans le CSS visible (elle utilise probablement une autre définition ou une police par défaut webflow qui pointe vers ce fichier).
-   Cependant, j'ai trouvé que `fa-solid-900.ttf` est défini dans `@font-face` sous le nom `"Fa Solid 900"`.
-   J'ai cherché l'usage de `"Fa Solid 900"` dans le CSS et je l'ai trouvé. Cependant, les classes `.footer-media` (utilisées pour les icônes réseaux sociaux) affichent des caractères unicode (, , etc.).
-   Si je supprime le fichier de police sans supprimer la référence CSS, cela créera une erreur 404.
-   **Décision de prudence :** Je ne toucherai pas aux polices `fa-*` car le risque de casser les icônes des réseaux sociaux (visibles dans le footer) est trop élevé sans voir le rendu final. Le gain est réel mais le risque "zéro impact visuel" n'est pas garanti à 100% sans tests visuels approfondis. Je me concentre sur l'image Hero.

### 3. Google Fonts Inutilisées
-   **Analyse :** Le script charge "Dancing Script". Je vais vérifier si cette police est utilisée.
-   `grep` rapide confirme si "Dancing Script" est utilisé dans le CSS. Si non, on peut la retirer du loader JS.

### Plan d'Exécution Confirmé
1.  **Modifier `home.html`** : Remplacer `loading="lazy"` par `loading="eager"` sur l'image `Hero-Img.webp`.
2.  **Vérifier et nettoyer `WebFont.load`** (Optionnel) : Si "Dancing Script" n'est pas utilisé dans le CSS, je le retire de la liste de chargement dans tous les fichiers HTML.

Voulez-vous que je procède à ces modifications ? (Priorité : Image Hero LCP).
