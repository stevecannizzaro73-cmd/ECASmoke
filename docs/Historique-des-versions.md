# Historique des versions d’ECASmoke

Cet historique a été reconstitué à partir de la conversation et du HTML sauvegardé. Les versions intermédiaires sont décrites par grandes étapes lorsque leur contenu exact n’a pas pu être établi.

- **v0.4.1** — Export autonome d’origine. Le dépôt GitHub conserve la restauration de cet export et sa mise en sources modifiables.
- **v0.5 à v0.7** — Évolution du modèle de combustion et introduction des phénomènes thermiques.
- **v0.8 à v0.12** — Évolution des plans de parking et des résidences multi-niveaux. Ajout et révision des situations de départ, de la numérotation et de l’affichage de la coupe.
- **v0.13** — Ameublement des appartements et réglage du vent directement sur le plan.
- **v0.14 à v0.16** — Jauge d’efficience, détecteur multigaz et alarmes. Le modèle suit le CO indépendamment des particules de fumée.
- **v0.17** — Modèle de combustion commun fondé sur l’oxygène disponible et la réserve de combustible. Libellé **Multigaz** et progression de la jauge au début de la combustion.
- **v0.18.0** — Chronologie interactive des mesures en Expert avec curseur de relecture et repères d’action.

## v0.19

- **v0.19.0** — Fiche pédagogique et chronologie des mesures dans les onze scénarios et les 24 situations.
- **v0.19.1** — HSP en lecture seule. Les niveaux de logements sont à 2,50 m et les niveaux de parking souterrain à 2,60 m. Le volume est calculé à partir de la surface du contour et de la HSP.
- **v0.19.2** — Flèches horizontales pour la rampe du scénario 07 et représentation des trois niveaux dans la coupe.
- **v0.19.3** — La coupe du scénario 07 suit l’ordre Cage A, Parking, Cage B.

## v0.20

- **v0.20.0** — La coupe affiche chaque volume par son nom et suit la disposition du plan. Un clic sélectionne le volume.
- **v0.20.1** — Les caves communicantes et leurs couloirs apparaissent en un ensemble dans la coupe. La concentration est calculée sur la masse et le volume totaux.
- **v0.20.2** — La pose de stop-fumée est retirée de la porte de garage au R-1 du scénario 08.
- **v0.20.3** — Harmonisation des tailles de police, dont les titres **Fiche pédagogique**, **Chronologie des mesures** et **Bilan CO · Multigaz** dans l’inspecteur.

## Récupération de la v0.20.3

Les sources de l’interface, du moteur et des plans ont été extraites du fichier `ECASMOKE-v0.20.3.html` fourni par l’auteur. Le dépôt conserve cet exemplaire dans le dossier `codex`. La commande de compilation régénère un HTML identique à cet exemplaire. Le mode d’emploi et cet historique ont été reconstitués séparément.
