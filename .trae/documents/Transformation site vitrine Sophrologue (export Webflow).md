## Étape 1 — Inventaire des liens (lecture seule)

- home.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*, checkout.html
  - Liens neutralisés à corriger: index.html, team.html
  - Liens externes non pertinents: webflow marketplace (templates)
- about-us.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*, checkout.html
  - Liens neutralisés à corriger: index.html, team.html, shop.html
  - Liens externes non pertinents: webflow marketplace (templates)
- sessions.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*, checkout.html
  - Liens neutralisés à corriger: index.html, case-studies.html, team.html, shop.html, authentication/*
  - Liens externes non pertinents: psychologyfz.webflow.io (singles), webflow marketplace
- appointment.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*, checkout.html
  - Liens neutralisés à corriger: index.html, case-studies.html, team.html, shop.html, authentication/*
  - Liens externes non pertinents: psychologyfz.webflow.io (singles), webflow marketplace
- contact-us.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*
  - Liens neutralisés à corriger: index.html, case-studies.html, team.html, shop.html, authentication/*
  - Liens externes non pertinents: psychologyfz.webflow.io (singles), webflow marketplace
- articles.html
  - Lang: fr
  - Liens internes: home.html, sessions.html, about-us.html, appointment.html, articles.html, contact-us.html, 401.html, 404.html, utility-pages/*
  - Liens neutralisés à corriger: index.html, case-studies.html, team.html, shop.html, authentication/*
  - Liens externes non pertinents: psychologyfz.webflow.io (singles), webflow marketplace

## Étape 2 — Corrections minimales des liens

- Remplacer `index.html` → `home.html` (logo, nav, footer).
- Remplacer `shop.html` → `sessions.html`.
- Remplacer `team.html` → `about-us.html`.
- Remplacer `case-studies.html` → `articles.html`.
- Remplacer `authentication/*` → `appointment.html` (ou `contact-us.html` selon le contexte du bouton).
- Remplacer les liens `psychologyfz.webflow.io/*` “Single” vers pages utiles correspondantes: Session→`sessions.html`, Case Study→`articles.html`, Team→`about-us.html`, Shop→`sessions.html`, Article→`articles.html`.
- Supprimer ou remplacer le lien “See More Templates” (Webflow marketplace) par `articles.html`.
- Ne modifier que les attributs `href` des `<a>`; conserver classes, structure et interactions inchangées.

## Étape 3 — Refonte textuelle (pages utiles)

- home.html
  - H1/hero: positionnement clair (gestion du stress, sommeil, émotions).
  - Sections: services clés, déroulé d’une séance, bénéfices, CTA “Prendre rendez-vous” et “Découvrir les séances”.
  - Témoignages: adapter uniquement le texte.
- about-us.html
  - Raconter l’histoire, la formation (RNCP si souhaité), l’approche (méthode Caycedo/humaniste), valeurs et éthique.
- sessions.html
  - Cartes en offres: individuelle au cabinet/visio, groupe, entreprise.
  - Tarifs en texte indicatif, sans logique e‑commerce.
- appointment.html
  - Titres/labels orientés prise de rendez‑vous (nom, email, téléphone, créneau, message).
  - CTA clair “Envoyer ma demande”.
- contact-us.html
  - Titres/texte: coordonnées du cabinet (adresse, horaires), message de contact.
  - Conserver layout et formulaire.
- articles.html
  - Titres/descriptions pédagogiques (stress, sommeil, respiration, préparation examens, émotions).
  - Réécrire les titres d’articles en exemples cohérents, structure des cards inchangée.

## Étape 4 — Métas titres & descriptions

- Vérifier `<title>` (déjà FR) et ajouter/adapter `<meta name="description">` sur pages utiles:
  - home.html: "Sophrologue – Cabinet de sophrologie. Gestion du stress, sommeil et émotions."
  - about-us.html: "À propos – Sophrologue. Parcours, formation et approche bienveillante."
  - sessions.html: "Séances de sophrologie – Individuel, groupe, en ligne et en cabinet."
  - appointment.html: "Prendre rendez‑vous – Contactez le cabinet de sophrologie."
  - contact-us.html: "Contact – Adresse, horaires et message au cabinet de sophrologie."
  - articles.html: "Articles de sophrologie – Conseils pour le stress, le sommeil et les émotions."
- Laisser les pages neutralisées en `noindex`.

## Étape 5 — Vérifications de sécurité du code

- HTML valide: aucune balise ouverte/fermée de travers.
- Classes Webflow intactes: `.w-*`, `data-w-id`, `data-*` non modifiés.
- Scripts inchangés: ne pas toucher à `webflow.js` ni aux interactions.
- Images inchangées: aucune modification de `<img>`, `src/srcset/sizes`, backgrounds CSS.
- CSS: aucune suppression; surcharges éventuelles uniquement en fin de `css/sophrologie-exemple.webflow.css`, locales et non destructrices (laisser le masquage du panier tel quel).

## Fichiers ciblés (modifications prévues)

- `home.html`, `about-us.html`, `sessions.html`, `appointment.html`, `contact-us.html`, `articles.html` (liens et textes uniquement).
- `css/sophrologie-exemple.webflow.css` (uniquement si une mini‑surcharge locale est absolument nécessaire; sinon inchangé).

## Garanties de non‑régression

- Layout intact: aucun container/grille/section supprimé, aucune marge/padding modifié visiblement, aucun breakpoint touché.
- Interactions/scrips intacts: propriétés d’animations, hooks Webflow conservés.
- Pages neutralisées restent noindex et non linkées publiquement.
- Aucune image modifiée ni générée.

## Livraison & rapport

- Liste des fichiers modifiés.
- Résumé des modifications par fichier.
- Confirmation explicite: images inchangées, pages neutralisées toujours `noindex`, layout inchangé.

Souhaitez‑vous que je lance l’implémentation selon ce plan (liens → textes → métas → vérifs) ?