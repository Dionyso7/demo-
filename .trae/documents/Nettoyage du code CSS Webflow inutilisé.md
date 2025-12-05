Je vais mettre en place une procédure de nettoyage automatique pour supprimer le code CSS inutilisé en me basant sur la structure actuelle de vos fichiers HTML.

### Analyse de l'existant
*   **Structure :** Export Webflow standard (`.html`, `css/`, `js/`).
*   **Fichier cible :** `css/sophrologie-exemple.webflow.css` (contient vos styles personnalisés).
*   **Fichiers témoins :** L'ensemble des pages HTML (`index.html`, `about-us.html`, etc.) définit la "composition visuelle actuelle".
*   **Outil :** Je vais utiliser le fichier `cleanup_script.py` déjà présent pour exécuter cette tâche proprement.

### Plan d'action

#### 1. Inventaire des classes (Python)
Je vais écrire un script dans `cleanup_script.py` qui va :
*   Scanner tous les fichiers `.html` du dossier racine.
*   Extraire toutes les classes CSS utilisées (attributs `class="..."`).
*   Identifier les classes dynamiques Webflow (commençant par `w-`) pour éviter de casser les animations.

#### 2. Filtrage du CSS
Le script va ensuite :
*   Lire le fichier `css/sophrologie-exemple.webflow.css`.
*   Analyser chaque règle CSS.
*   Supprimer les règles dont les sélecteurs ne correspondent à aucune classe trouvée dans le HTML.
*   Conserver systématiquement les règles appliquées aux balises HTML standard (`body`, `h1`, `p`, etc.) et les pseudo-classes (`:hover`, `:focus`).

#### 3. Génération et Substitution
*   Générer un nouveau fichier optimisé : `css/sophrologie-exemple.clean.css`.
*   Mettre à jour les fichiers HTML pour pointer vers ce nouveau fichier CSS.

#### 4. Vérification
*   Vous pourrez vérifier visuellement via le serveur local (déjà actif sur le port 8000) que le design reste identique.
*   Si le résultat est concluant, nous pourrons supprimer l'ancien fichier CSS.

Voulez-vous que je procède ainsi ?