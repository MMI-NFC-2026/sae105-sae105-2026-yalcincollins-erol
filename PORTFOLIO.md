# Portfolio de compétences — SAÉ 105

## Auto-positionnement

Niveaux proposés à confirmer par Erol Yalcin-Collins à partir de sa participation et de ce qu’il sait expliquer.

| Apprentissage critique | Niveau proposé | Preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Les commits `011c3da` et `cf12f76` montrent deux étapes de travail dans Git. Les contrôles dans Chrome sont décrits dans [NOTES.md](NOTES.md#11-décembre-2026--photos-des-fiches-datelier). |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | Dans [atelier-crevaison.html](atelier-crevaison.html#L43), le contenu principal regroupe le fil d’Ariane, le titre de la fiche et la figure avec sa légende. La [grille de la galerie](src/css/style.css#L613) reste fluide. |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | La [fonction qui affiche une photo](src/js/visionneuse.js#L15) lit le lien, le texte alternatif et la légende de la fiche. Le [prototype ouvert](https://www.figma.com/design/MZr5UzzjYW4jhWM6yc0Bt5?node-id=58-503) permet de feuilleter les trois photos. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait avec aide | Le tag `rendu` pointe sur `ce408ca`. Le site répond sur [Netlify](https://cle-de-quinze-velo.netlify.app/) et une [adresse inexistante](https://cle-de-quinze-velo.netlify.app/introuvable/velo) affiche la page personnalisée avec un code HTTP 404. |

## Trace de la semaine

Le vendredi 11 décembre, Karim Benali a demandé de pouvoir ouvrir les photos sur les fiches « Réparer une crevaison » et « Régler ses freins à disque ».
La demande portait aussi sur le retour au même endroit dans la fiche après avoir feuilleté les photos.

Le dialogue HTML était déjà utilisé pour le menu, ce qui a donné un point de départ pour gérer Échap et empêcher l’accès au contenu derrière la fenêtre.
Chaque photo reste un lien vers son image. En ouvrant le dialogue, le script réutilise le texte alternatif et la légende déjà présents dans la fiche.
Les essais ont porté sur la fermeture après un changement de photo, car le focus devait revenir à la photo qui avait ouvert la fenêtre.
Pour une prochaine interaction, je commencerais par tester ce parcours sur un petit écran et au clavier, dès le premier prototype.

Cette trace illustre la composante essentielle **qualité des interactions**. L’expérience reste cohérente au toucher et au clavier.
