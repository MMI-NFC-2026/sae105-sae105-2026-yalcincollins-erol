# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Le cadre Accueil de 360 px fournit la référence mobile. Les cadres des six autres pages ont servi à relever l’ordre des sections, ainsi que les icônes et les emplacements des images. La rubrique Nous trouver reprend l’encart d’adresse montré dans Figma.

Le jeudi, l’encart jaune de la bourse est ajouté sous l’accroche avec le bouton principal de la charte. Le prototype relie ce bouton à l’écran Contact, où la liste des objets inclut la bourse. L’accueil montre le premier atelier du carrousel et ses deux commandes.

## Le HTML

Les sept pages reprennent le contenu du kit. Les fiches ont la même structure et les six ateliers figurent dans la liste. Les deux ateliers qui disposent d’une fiche sont reliés depuis les cartes et leurs pages de détail. Les filtres et le formulaire sont structurés en HTML, avec des libellés, des types de champs et les champs obligatoires.

## Le CSS

La feuille `src/css/charte.css` reprend les couleurs nommées par rôle, l’échelle de tailles, les espacements et les rayons de la maquette. Grandstander sert aux titres et Lexend au texte courant. Les deux polices sont locales, en WOFF2, et leurs licences sont conservées dans le dépôt.

La feuille `src/css/style.css` pose les composants de l’accueil, le pied de page et la mise en forme des pages intérieures. Les filtres, les informations pratiques des fiches et la citation de l’association reprennent les fonds et les rayons de la charte. La colonne reste fluide et `object-fit` recadre les images de cartes en conservant leurs proportions.

## Le défi de ma charte

Sur l’accueil et la liste des ateliers, `rotate` incline les cartes en alternance. Elles se redressent au survol ou à la prise de focus avec une transition de 180 ms. La préférence de mouvement réduit désactive l’inclinaison et la transition. Sur l’accueil, `counter()` numérote les trois étapes de la liste « Comment ça marche ».

## L’accessibilité

Les pages ont un titre principal, un lien d’évitement et des textes alternatifs pour les photos. Le menu s’ouvre au clavier, place le focus sur Fermer et rend le focus au bouton qui l’a ouvert. Les commandes du menu mesurent au moins 44 px et l’animation est supprimée quand l’utilisateur préfère réduire les mouvements.

## Le poids des pages

Les neuf JPEG livrés passent de 4 277 382 à 931 289 octets, soit 78 % de réduction. Les exports conservent leurs proportions et utilisent 800 px sur le grand côté des petites cartes, 900 px pour la galerie, 1 080 px pour les photos utilisées aussi comme illustrations des fiches et 1 200 px pour l’accroche. La qualité JPEG est réglée à 78. Les fichiers sources restent accessibles dans le premier commit du kit.

Un nouvel export WebP depuis les fichiers sources conserve ces dimensions et ramène le total des neuf photos à 748 308 octets. Cela représente 20 % de moins que les JPEG optimisés et 82,5 % de moins que les originaux.

L’image d’accroche est disponible en trois largeurs. À 360 px de largeur d’écran, Chrome charge 43 ko si la densité vaut 1 et 86 ko si elle vaut 2. La version large pèse 160 ko. L’affiche de la vidéo réutilise la version de 768 px.

L’extrait Pexels de CityXcape est exporté à 640 × 360 px et passe de 32,0 Mo à 2,75 Mo. Le lecteur ne demande pas le fichier vidéo avant la lecture. Cet extrait muet dure 40 secondes. Le kit indique 1 min 30. La piste WebVTT décrit les gestes à l’écran et le crédit figure dans les mentions légales.

## Le JavaScript

Le menu utilise `showModal()` sur un dialogue HTML. Le navigateur gère Échap et rend le contenu arrière inactif. La feuille de style bloque le défilement tant que le menu est ouvert. En l’absence de JavaScript, les liens de navigation restent visibles dans l’en-tête.

Le carrousel présente une carte à la fois et boucle entre les trois ateliers. Les boutons natifs répondent à Entrée et Espace, et les flèches gauche et droite fonctionnent lorsque le focus est sur les commandes. Une zone de statut annonce le numéro et le titre de la carte. Sans JavaScript, les trois cartes s’affichent à la suite.

## L’IA

### 9 décembre 2026 — Premier export des photos

- **Commit** « Allège les neuf photos du kit pour le mobile ».
- **Demande reçue par Codex (GPT-6)** « Attention a bien exporter les images pour qu elles soient moins volumineuse, comme c est dit dans le sujet. »
- **Choix et contrôle effectué par Codex** Chaque taille dépend de l’emplacement de la photo. Les neuf fichiers ont été mesurés avant et après l’export et leurs proportions ont été conservées.

### 9 décembre 2026 — Intégration du contenu

- **Commit** « Intègre le contenu des sept pages du kit ».
- **Demande reçue par Codex (GPT-6)** « Il faudra faire que la partie pour aujourdjui. », précisée par « voici le sujet d aujoudhui » avec les PDF. Pour cette étape, la consigne est d’écrire le HTML des sept pages avec leur contenu.
- **Choix et contrôle effectué par Codex** Navigation partagée, fiches basées sur le même gabarit et textes alternatifs propres aux images. Les sept fichiers passent la validation avec HTML Validate. Des images extraites de la vidéo ont servi à décrire l’action dans la piste WebVTT.

### 9 décembre 2026 — Charte et typographie

- **Commit** « Pose les variables et polices de la charte Ludique ».
- **Demande reçue par Codex (GPT-6)** « Il faudra faire que la partie pour aujourdjui. », avec la maquette fournie et le PDF. La consigne du mercredi après-midi couvre les variables, les polices et les échelles.
- **Choix et contrôle effectué par Codex** Les tailles de texte sont en `rem` et les polices sont servies en local. Les styles de titres et de texte reprennent les rôles de la maquette. Chrome a chargé les deux polices sur les sept pages.

### 9 décembre 2026 — Accueil et pied de page

- **Commit** « Met en forme l’accueil et le pied de page ».
- **Demande reçue par Codex (GPT-6)** « Voici au besoin la maquette » et « Il faudra faire que la partie pour aujourdjui. » Le jalon du mercredi après-midi demande que l’accueil ressemble à son template.
- **Choix et contrôle effectué par Codex** Les sections reprennent la palette et les espacements de Figma. L’accueil a été contrôlé dans Chrome sur des largeurs de 240 à 768 px. La flèche de la variante contour a été reprise du bouton correspondant dans Figma.

### 9 décembre 2026 — Menu mobile

- **Commit** « Rend le menu mobile rétractable et accessible ».
- **Demande reçue par Codex (GPT-6)** « Il faudra faire que la partie pour aujourdjui. », accompagnée de la maquette et du sujet global. Le menu fait partie de l’en-tête du mercredi et doit rester utilisable au clavier.
- **Choix et contrôle effectué par Codex** Le dialogue HTML conserve les comportements natifs de fermeture et de focus. Contrôles dans Chrome sur les sept pages : ouverture, fermeture par Échap et par le bouton, retour du focus, blocage du défilement et respect de la préférence de mouvement réduit.
- **Documentation consultée** [MDN – élément `dialog`](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/dialog).

### 9 décembre 2026 — Photos WebP

- **Commit** « Exporte les photos en WebP pour alléger les pages ».
- **Demande reçue par Codex (GPT-6)** « Attention a bien exporter les images pour qu elles soient moins volumineuse, comme c est dit dans le sujet. »
- **Choix et contrôle effectué par Codex** Les fichiers d’origine ont servi à l’encodage pour éviter de recomprimer les JPEG déjà optimisés. Les neuf WebP ont été mesurés. Leur chargement a été contrôlé dans Chrome sur les pages qui les utilisent.

### 9 décembre 2026 — Tailles de l’image d’accueil

- **Commit** « Adapte la taille de l’image d’accueil à l’écran ».
- **Demande reçue par Codex (GPT-6)** « Attention a bien exporter les images pour qu elles soient moins volumineuse, comme c est dit dans le sujet. »
- **Choix et contrôle effectué par Codex** `srcset` propose trois tailles et `sizes` indique l’espace occupé par l’image. Chrome a chargé une seule version par affichage, y compris sur les écrans de densités 1, 2 et 3.

### 9 décembre 2026 — Logos des partenaires

- **Commit** « Dessine les logos des quatre partenaires ».
- **Demande reçue par Codex (GPT-6)** Vérifier et intégrer les logos des partenaires.
- **Choix et contrôle effectué par Codex** Le kit demande de dessiner les logos de ses quatre partenaires fictifs. Chaque SVG associe un symbole et le nom du partenaire. Les quatre images et leurs textes alternatifs ont été vérifiés dans Chrome à 240, 360 et 800 px.

### 9 décembre 2026 — Plan de Montbéliard

- **Commit** « Ajoute un plan de Montbéliard à la page Contact ».
- **Demande reçue par Codex (GPT-6)** Ajouter une image de la carte dans la rubrique « Nous trouver ».
- **Choix et contrôle effectué par Codex** Le géocodage de l’IGN renvoie d’autres rues pour l’adresse du kit. L’extrait montre le centre de Montbéliard sans repère d’adresse. Le fichier WebP de 900 × 480 px pèse 153 ko. L’affichage, le lien d’agrandissement et le crédit ont été vérifiés dans Chrome à 360 et 800 px.
- **Source cartographique** [Plan IGN, Licence Ouverte 2.0](https://www.data.gouv.fr/datasets/plan-ign).

### 10 décembre 2026 — Demande client et mise en forme du jeudi

- **Commits** « Annonce la bourse aux vélos (closes #1) » et « Met en forme les pages et anime les ateliers ».
- **Demande reçue par Codex (GPT-6)** Traiter la demande de Léa Morel sur le site et dans Figma, mettre en forme les pages intérieures et réaliser le défi Ludique puis le carrousel.
- **Choix effectués par Codex** Réemploi des couleurs, polices et composants de la charte. Le bouton de l’annonce cible le formulaire existant. Les cartes du carrousel partagent le même emplacement pour que les commandes restent à la même hauteur.
- **Ticket GitHub** La demande de Léa porte le numéro #2 dans ce dépôt. Le commit « Relie l’annonce au ticket client (closes #2) » rattache la modification à ce ticket. La pull request Feedback porte le numéro #1.

### 11 décembre 2026 — Photos des fiches d’atelier

- **Demande de Karim Benali, ticket #3.** Ouvrir la grande photo ou une vignette, feuilleter les trois photos et revenir à la même place dans la fiche.
- **Réalisation avec Codex (GPT-6).** Chaque photo est un lien vers son WebP. Le script commun ouvre un dialogue natif et lit le texte alternatif et la légende dans la fiche. Il garde en mémoire le lien d’ouverture, même quand on change de photo. Le CSS conserve les proportions de l’image et bloque le défilement de l’arrière-plan.
- **Contrôle local.** Dans Chrome, les six points d’entrée ont été essayés à 240, 360, 640 et 1 280 px de large. Après passage de la première à la dernière photo, le bouton Fermer et la touche Échap rendent le focus à la photo de départ et conservent le défilement. Les vignettes sans légende s’ouvrent avec leur propre texte alternatif. Les six liens directs ont aussi été suivis avec JavaScript désactivé.
- **Maquette.** Chaque photo ouvre son propre état. Les boutons du prototype passent à l’état voisin ou ferment la fenêtre. [Visionneuse Crevaison](https://www.figma.com/design/MZr5UzzjYW4jhWM6yc0Bt5?node-id=58-503) · [Visionneuse Freins](https://www.figma.com/design/MZr5UzzjYW4jhWM6yc0Bt5?node-id=58-559)

### 11 décembre 2026 — Préparation du rendu

- **Page 404 et recherche.** La page reprend la maquette. La recherche compare les mots saisis aux intitulés des sept pages et à leurs mots-clés. Les adresses à partir de la racine restent valables lorsque l’erreur survient dans un sous-dossier.
- **Formulaire.** Le navigateur vérifie les champs obligatoires, le format du courriel et le consentement avant l’envoi. Le balisage prépare la collecte via Netlify Forms. [Configuration de Netlify Forms](https://docs.netlify.com/manage/forms/setup/)
- **Vidéo.** Le montage reprend le plan de CityXcape, trois plans d’atelier d’Ashish Jatiani et deux cartons composés avec les photos et la charte du site. La vidéo dure 1 min 30 et pèse 4,81 Mo. La piste WebVTT décrit chaque plan.
- **Hébergement.** Le README indiquait alors l’adresse en `netlify.app`.

### 13 décembre 2026 — Publication sur mon sous-domaine

J’ai réussi à relier mon sous-domaine géré chez Infomaniak à Netlify. J’ai ainsi pu publier le site à 15 h 42 (heure de Paris) à l’adresse [cle-de-15.yalcin-collins-erol.fr](http://cle-de-15.yalcin-collins-erol.fr/).
