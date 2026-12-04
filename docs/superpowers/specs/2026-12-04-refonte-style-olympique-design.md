# Refonte visuelle « Officiel et olympique » — site d'Ibrahim Issa Samsou

## Intention
Faire passer le site d'un rendu « modèle générique » à un rendu professionnel et marquant.
Publics : (1) la World Taekwondo et les instances qui sélectionnent les arbitres ; (2) le grand public.
Ils doivent percevoir immédiatement un officiel de niveau olympique, crédible et rigoureux.

## Objectifs
- Nouvelle identité visuelle, direction A « Officiel et olympique » (validée sur maquette).
- Toutes les sections restyles : nav, hero, chiffres clés, à propos, parcours, compétitions, qualifications, galerie, contact, pied de page.
- Remplacer les emojis (🏅🌍♿🤺🥋✉️📞📍📘) par des icônes SVG fines, intégrées au HTML.
- Animations discrètes (apparition au défilement), désactivées si `prefers-reduced-motion`.
- Rendu impeccable sur mobile, et en arabe (droite à gauche).

## Non-objectifs
- Pas de nouvelle structure ni de nouvelles sections (option 2 écartée pour l'instant ; une vitrine « Paris 2024 » pourra venir plus tard).
- Pas de nouveaux textes à traduire : les clés `data-i18n` existantes restent inchangées.
- Pas de framework ni d'outil de build : HTML/CSS/JS simples, comme aujourd'hui.

## Anti-objectifs (échec même si « ça marche »)
- Un rendu tape-à-l'œil ou « sport fun » qui affaiblit la crédibilité institutionnelle.
- Casser une langue, le filtre des compétitions, la galerie/lightbox ou le formulaire.
- Un site plus lent (polices et images doivent rester légères).

## Approches envisagées
1. **Nouveau style sur le site actuel** — retenue. Garde le contenu, les 4 langues et le JS ; le gain vient de l'habillage, qui est la vraie faiblesse aujourd'hui.
2. Refonte complète avec nouvelle structure — plus impressionnante mais impose de réécrire des textes en 4 langues ; écartée pour cette étape.

## Direction visuelle (décidée sur maquette)
- Fond crème (#f7f6f2 env.), bleu marine profond (#0b1f3a env.) pour le texte et les sections sombres, doré sobre (#8a6d3b env.) comme accent.
- Titres en serif élégante (Playfair Display) ; texte en Inter. Arabe : Noto Kufi Arabic conservée.
- Hero en deux colonnes : texte à gauche, grande photo Paris 2024 à droite, médaillon « Paris 2024 · Olympic Referee », bande de chiffres clés sous le texte.
- Angles nets ou très peu arrondis, filets fins, beaucoup d'espace : rendu « dossier officiel ».

## Choix laissés au constructeur (mes choix, à vérifier)
- Le rouge et le bleu du taekwondo disparaissent comme couleurs principales ; ils peuvent rester en touche minime (ex. le logo à deux points).
- Les valeurs exactes des couleurs et des espacements sont ajustées pour un bon contraste (WCAG AA).
- Modifications du HTML limitées à : icônes SVG, petites classes ou balises de mise en page. Les clés i18n ne bougent pas.

## Hors périmètre mais à signaler
Le contenu contient encore des éléments provisoires : email et téléphone d'exemple, une année « [Année] » dans le parcours, une compétition « [Nom du tournoi] ». Le nouveau design les rendra plus visibles ; il faudra les compléter.
