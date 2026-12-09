# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Le cadre Accueil de 360 px fournit la référence mobile. Les cadres des six autres pages ont servi à relever l’ordre des sections, ainsi que les icônes et les emplacements des images. La rubrique Nous trouver reprend l’encart d’adresse montré dans Figma.

## Le HTML

Les sept pages reprennent le contenu du kit. Les fiches ont la même structure et les six ateliers figurent dans la liste. Les deux ateliers qui disposent d’une fiche sont reliés depuis les cartes et leurs pages de détail. Les filtres et le formulaire sont structurés en HTML, avec des libellés, des types de champs et les champs obligatoires.

## Le CSS

La feuille `src/css/charte.css` reprend les couleurs nommées par rôle, l’échelle de tailles, les espacements et les rayons de la maquette. Grandstander sert aux titres et Lexend au texte courant. Les deux polices sont locales, en WOFF2, et leurs licences sont conservées dans le dépôt.

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

Les neuf JPEG livrés passent de 4 277 382 à 931 289 octets, soit 78 % de réduction. Les exports conservent leurs proportions et utilisent 800 px sur le grand côté des petites cartes, 900 px pour la galerie, 1 080 px pour les photos utilisées aussi comme illustrations des fiches et 1 200 px pour l’accroche. La qualité JPEG est réglée à 78. Les fichiers sources restent accessibles dans le premier commit du kit.

L’extrait Pexels de CityXcape est exporté à 640 × 360 px et passe de 32,0 Mo à 2,75 Mo. Le lecteur ne demande pas le fichier vidéo avant la lecture. Cet extrait muet dure 40 secondes. Le kit indique 1 min 30. La piste WebVTT décrit les gestes à l’écran et le crédit figure dans les mentions légales.

## Le JavaScript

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
