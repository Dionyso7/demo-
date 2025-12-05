## Objectif
Adapter le template Webflow “PsychologyFZ” pour un site vitrine de sophrologue, en supprimant/neutralisant les fonctionnalités non utiles (e‑commerce, comptes, etc.) sans impacter le layout ni casser les interactions existantes.

## Portée et principes
- Ne pas modifier les grilles, containers, classes ou animations existantes.
- Privilégier la neutralisation (désactivation/hide non destructif) plutôt que la suppression physique.
- Conserver les assets et CSS partagés (`css/webflow.css`, `css/sophrologie-exemple.webflow.css`, `js/webflow.js`).
- Mettre le contenu en français ultérieurement avec des longueurs de texte raisonnables pour éviter les ruptures de ligne non désirées.

## Pages à conserver (site vitrine)
- Accueil: `home.html` (à terme devenir `index.html`).
- À propos: `about-us.html`.
- Séances: `sessions.html` (liste) et, si besoin, une page détail unique: `detail_sessions.html`.
- Prendre rendez‑vous: `appointment.html` (formulaire de contact/simple CTA).
- Contact: `contact-us.html`.
- Blog/Articles (optionnel): `articles.html`; garder `detail_blog-posts.html` uniquement si des articles seront publiés.
- Utilitaires: `404.html`, `401.html` (protégé) conservés mais non mis en avant; `utility-pages/style-guide.html` conservé pour référence, non linké en prod.

## Pages à désactiver (non utiles au contexte)
- E‑commerce: `shop.html`, `detail_product.html`, `detail_sku.html`, `detail_category.html`, `checkout.html`, `order-confirmation.html`, `paypal-checkout.html`.
- Authentification: `authentication/sign-in.html`, `authentication/sign-up.html`, `authentication/forget-password.html`, `authentication/reset-password.html`.
- Éditorial non nécessaire: `case-studies.html`, `detail_case-studies.html`, `team.html`, `detail_team.html` (sauf si plusieurs praticiens).
- Page preview/template: `index.html` (sert aujourd’hui de page de promo du template; la remplacer plus tard par le contenu de `home.html`).

## Navigation et en‑tête (neutralisation sécurisée)
- Supprimer des menus les entrées « Shop », « Team », « Case Studies », liens “Single” externes et “Authentication”.
- Neutraliser l’icône/panneau Panier Webflow sans toucher au layout:
  - Cibler le wrapper du panier: `.w-commerce-commercecartwrapper.cart` présent dans l’en‑tête (ex. `home.html`:164‑219, `shop.html`:164‑220, `articles.html`:164‑220).
  - Ajouter une règle CSS globale non destructive: `visibility: hidden; pointer-events: none;` sur `.w-commerce-commercecartwrapper` pour conserver l’espace occupé tout en rendant l’élément inactif.
- Conserver les boutons “Consultation” et liens Contact.

## Désactivation e‑commerce (composants)
- Retirer les liens vers `checkout.html`, `paypal-checkout.html` et les boutons de « quick checkout » dans le DOM en‑tête uniquement si cela n’altère pas le flux flex; sinon, appliquer `visibility: hidden` sur leurs containers (`.w-commerce-commercecartquickcheckoutbutton`, `.w-commerce-commercecartapplepaybutton`).
- Ne pas supprimer `webflow.js` ni les classes `.w-commerce-*` partagées dans le CSS pour éviter tout side‑effect.

## Désactivation Authentification
- Retirer les liens de connexion/inscription des pages de navigation (ex. `index.html`:44‑45 « Authentication »).
- Conserver les pages auth sur disque mais les marquer en « noindex » via `<meta name="robots" content="noindex,nofollow">` si elles doivent rester accessibles techniquement.

## SEO et accessibilité (sans changer le layout)
- Mettre `lang="fr"` sur les pages conservées; mettre des `title` et `meta description` FR courtes (évite reflows).
- Remplacer les CTA « Purchase Now »/liens template par des CTA internes (Contact/Prise de RDV) sans changer les classes ni la structure (seulement le texte).
- Ajouter `rel="nofollow"` sur tout lien externe de démonstration restant.

## Assets et CSS
- Conserver tous les assets sous `images/` et `fonts/`; ne pas nettoyer tant que les pages finales ne sont pas validées.
- Centraliser les neutralisations dans `css/sophrologie-exemple.webflow.css` pour garder le layout intact et réversible.

## Plan de validation (zéro impact layout)
- Ouvrir les pages clés sur desktop/mobile et vérifier:
  - Header et grilles identiques (espacements, alignements, breakpoints).
  - Aucune console error liée à e‑commerce/auth.
  - Interactions Lottie/IX2 inchangées (ex. `index.html`:76‑77 pour l’icône menu).
- Vérifier que le panier ne s’ouvre plus et que ses éléments sont invisibles mais l’espace est conservé.
- Confirmer que toutes les entrées désactivées ont disparu des menus sans modifier la structure des containers.

## Étapes concrètes (séquencées)
1. Neutraliser l’icône Panier via CSS global (`visibility: hidden; pointer-events: none` sur `.w-commerce-commercecartwrapper`).
2. Nettoyer la navigation: supprimer les items non utiles des menus dans `home.html`, `articles.html`, `sessions.html`, etc. en conservant les wrappers et classes.
3. Retirer les liens de pages inutiles (Shop/Auth/Case Studies) des dropdowns, sans toucher aux grilles `grid-2-columns`.
4. Marquer les pages inutiles en « noindex » si elles restent sur disque; sinon, les retirer du déploiement.
5. Basculer la home: remplacer `index.html` par le contenu de `home.html` ou créer une redirection légère.
6. Passer l’interface en français (titres/copies), en respectant les longueurs pour préserver les wrapping.
7. Revue responsive et accessibilité, ajuster uniquement les textes si wrapping inattendu.

## Livrables
- Navigation épurée et cohérente pour une sophrologue.
- E‑commerce et Auth désactivés sans aucun impact de layout.
- Pages et assets conservés ou neutralisés de manière réversible.
- Plan de vérification exécuté sur desktop/mobile.