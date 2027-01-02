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
- **v0.20.4** — La touche **Suppr** retire l’équipement sélectionné comme la corbeille. Les flèches des sauts-de-loup et des exutoires suivent le sens du débit net. Un saut-de-loup en façade peut capter le jet d’un ventilateur orienté vers lui.
- **v0.20.5** — L’aide développe le sigle CFD en *Computational Fluid Dynamics*.
- **v0.20.6** — Au R-1 du scénario 08, les portes d’accès aux caves A et B font face aux portes côté parking. Les cages d’escalier des scénarios 02 à 05 disposent d’une fenêtre extérieure au R+1 et au R+2, fermée au départ.
- **v0.20.7** — Les portes d’ascenseur et du monte-voitures utilisent uniquement les états **Ouvert** et **Fermé**. Les ouvertures partielles enregistrées auparavant deviennent des ouvertures complètes à l’import.
- **v0.21.0** — Les ouvrants extérieurs affichent des panaches dans tous les scénarios lorsqu’ils laissent sortir de la fumée. Leur opacité suit la concentration calculée et leur trajectoire tient compte du vent. L’inspecteur indique la concentration de la fumée sortante.
- **v0.21.1** — Dans toutes les situations des scénarios 02 à 05, le mur et la porte entre le séjour et la cuisine de l’appartement B sont retirés à chaque étage. Les deux espaces forment un volume commun de 31,2 m² pour le calcul des fumées.
- **v0.21.2** — Le menu **Niveau affiché** présente les étages du plus haut au plus bas, avec les sous-sols en fin de liste.
- **v0.21.3** — Suppression du repère « 01 » à côté du titre **Préparer la situation**.
- **v0.21.4** — Le panneau de gauche prend le titre **Préparer l’exercice**.
- **v0.22.0** — Les panneaux de préparation et d’inspection se replient indépendamment pour agrandir le plan. Leur largeur s’adapte aux fenêtres étroites et les bandeaux s’affinent sur les fenêtres peu hautes. Le choix du niveau reste accessible au-dessus du plan lorsque le panneau de préparation est replié.
- **v0.22.1** — Les coupes des scénarios 02 à 05 placent toutes les pièces de l’appartement A, dont sa salle d’eau, à gauche de la cage d’escalier. Dans le scénario 08, les volumes des bâtiments A et B restent chacun de leur côté. La coupe reprend le nom Attique et affiche la légende des échanges lorsqu’une liaison verticale est présente.
- **v0.22.2** — L’encadré pédagogique sous le plan est retiré. L’avertissement et les hypothèses de simulation figurent dans **Aide → Limites du modèle**.
- **v0.22.3** — La simulation et la légende occupent moins de hauteur sur les petites fenêtres. Le cadrage de référence du plan est agrandi et s’affiche à **100 %**.

## v0.23

- **v0.23.0** — Plan, coupe verticale et double vue synchronisés. Coupes A-A et B-B déplaçables, schéma automatique, calques, zoom et plein écran.
- Réseau de pressions avec densité variable, bilan massique et échanges par tranches. Affichage des débits verticaux et des niveaux neutres estimés. Les valeurs de débit peuvent différer de la v0.22.3.
- Conditions thermiques, hauteurs par niveau et huit configurations de démonstration. Comparaison avec et sans tirage à actions identiques.
- Sauvegarde des préférences et migration des anciens scénarios. Les fichiers sans température initiale reprennent la température extérieure dans les limites du réglage intérieur.

### v0.23.1

- Les cages d’escalier ouvertes permettent la montée des fumées avec retour d’air même lorsque le débit massique net est nul. Les deux courants apparaissent dans la coupe et le tableau de bord.
- Les volumes vides sont blancs en coupe. Un dégradé de gris suit l’accumulation et l’évacuation des fumées.
- Scénario 08, les séjours des bâtiments A et B se trouvent de part et d’autre de leurs cages respectives dans le schéma automatique.
- Scénario 09, suppression des marquages P7 et P17 devant le monte-voitures aux niveaux R-1 et R-2, y compris au rechargement d’un ancien exercice. Les autres numéros sont conservés.

### v0.23.2

- La police Inter est utilisée dans toute l’application. Les tailles sont harmonisées par usage dans les panneaux, les commandes, l’aide, le plan et la coupe.
- Le plan affiche les noms et les surfaces à la même taille. Le placement vérifie toute l’étiquette, y compris dans les locaux à angles obliques ou en retrait, et tient compte de l’espace disponible autour du mobilier et des équipements.
- Les repères numérotés et la liste **Locaux** permettent de retrouver les noms complets et les surfaces sur les plans denses. L’export PNG complète les étiquettes manquantes sous l’image.
- Dans les caves, l’inspecteur distingue la surface totale de la surface sélectionnée. Les calculs de simulation restent inchangés.

### v0.23.3

- La coupe verticale positionne les portes et les fenêtres d’après leurs coordonnées dans chaque local. Le schéma automatique et la coupe A-A suivent l’axe horizontal du plan. La coupe B-B suit l’axe vertical.
- Correction des inversions, notamment dans le bureau sud du scénario 09. Une coupe qui traverse plusieurs parties du même local rattache chaque ouvrant à la partie la plus proche.
- Les cloisons perméables des caves se distinguent des portes. La position d’un groupe de caves tient compte de son étendue complète.
- Le clic sur un ouvrant conserve la vue d’ensemble des bâtiments du scénario 08. Le moteur de simulation reste inchangé.

## v0.24

### v0.24.0

- Ajout du scénario Expert **12 · RAMA · Caissons de formation**, avec deux situations de départ, trois plans de niveaux et les coupes avant et arrière. Les dimensions sont estimées à partir de conteneurs maritimes standard.
- Les deux foyers se règlent séparément. L’inspecteur distingue la production totale, la part de chaleur transmise à l’air et la part des fumées rejetée dans chaque local. Il affiche aussi la température de la couche haute.
- Le bilan du foyer fermé comptabilise les rejets directs de fumées et de CO vers l’extérieur. La fiche pédagogique et le mode d’emploi précisent les hypothèses à confirmer au centre de formation.
- Extension des contrôles aux 12 scénarios et 26 situations, avec vérification des deux coupes, des bilans de masse et de la sauvegarde des réglages.

### v0.24.1

- Scénario 12 · Correction des plans et coupes des trois niveaux à partir du document *Plan caisson-vierge*. Recalcul des surfaces et volumes avec les cotes intérieures disponibles.
- Les deux foyers se trouvent au RDC. Le bleu est ouvert dans le caisson sud. Le vert occupe un compartiment distinct, avec une porte fermée au départ dont le battant s’ouvre dans le caisson nord.
- La simulation conserve les produits de combustion dans le compartiment jusqu’à l’ouverture de la porte. Les échanges passent ensuite par cette porte. La sauvegarde des anciens exercices conserve leur modèle de rejet.
- L’inspecteur affiche la concentration de fumée à côté des autres mesures de chaque foyer. La sélection d’un foyer depuis **Foyers du RAMA** affiche la coupe correspondante en double vue.

### v0.24.2

- Retrait des anciens scénarios 10 (Flashover) et 11 (Backdraft) du catalogue Expert. Les fichiers JSON déjà enregistrés restent importables.
- RAMA passe du numéro 12 au numéro 10 et s’ouvre directement en mode Expert. Ses deux situations sont conservées.
- Les neuf scénarios Standard restent inchangés. Le catalogue compte désormais 10 scénarios et 22 situations.

### v0.24.3

- Dans les deux situations du scénario 10 RAMA, la « Salle de formation » du R+1 devient **Grand volume** sur le plan, en coupe et dans l’inspecteur. À l’import, les anciens exercices reprennent ce libellé si le nom d’origine était conservé.

### v0.24.4

- Dans les deux situations RAMA, le clic à droite du caisson sud dans le cadre bleu du RDC ouvre la coupe arrière et sélectionne le caisson nord. Le local du foyer isolé reste visible et la porte conserve son état. Auparavant, le clic sélectionnait l’accès ouest.

### v0.24.5

- Retrait de la situation B du scénario 10 RAMA. La situation A démarre avec les portes fermées et les deux foyers éteints. Les anciens exercices B restent importables avec leurs réglages.
- Les scénarios Standard sont inchangés. Le catalogue compte 21 situations.

### v0.24.6

- RAMA · Le plan et la coupe montrent le doublage intérieur du local isolé. En coupe, le foyer se trouve en bas à gauche et la porte, plus courte, est centrée verticalement. Les dimensions de calcul restent inchangées.

### v0.24.7

- RAMA · « Local isolé » devient « Foyer isolé ». En coupe, le symbole se trouve au sol contre la paroi droite. Les calculs restent inchangés.

## v0.25

### v0.25.0

- En Expert, la situation A du scénario 10 RAMA s’ouvre sur le foyer isolé, porte fermée. Seul ce foyer démarre à la mise en marche de la simulation. Le foyer ouvert reste disponible et éteint.
- Chaque foyer dispose d’une charge réglable avec − et +, initialement deux palettes EURO de 25 kg. L’inspecteur affiche la masse, les énergies théorique et utilisable, ainsi que le pourcentage de combustible restant. L’export des mesures inclut les coefficients du bois et le suivi de la réserve.
- La fumée et le CO dépendent de la quantité de bois consommée. La puissance est limitée par l’oxygène et la réserve. L’aide et le mode d’emploi précisent les hypothèses et les limites de cette extrapolation des essais NIST/NRC.
- Le mode Manuel et les anciens exercices enregistrés conservent leurs réglages. Les calculs des scénarios Standard restent inchangés.

## v0.26

### v0.26.0

- Les nouveaux foyers sur palettes du RAMA suivent quatre phases de combustion. L’inspecteur distingue la phase théorique et la puissance effective limitée par la réserve et l’oxygène. La consommation réelle détermine la chaleur, les particules et le CO.
- Les exercices plus anciens restent compatibles. Le mode Standard conserve ses calculs.

## v0.27

### v0.27.0

- Toutes les situations A du mode Standard démarrent sans foyer et sans ventilateur, portes de garage et autres portes fermées. Les passages permanents sont préservés. Le RAMA conserve son départ en Expert.
- Les scénarios 02, 04 et 05 sont masqués sans renumérotation. Leurs exercices enregistrés restent importables.
- Au R-1 du scénario 08, la situation B place le seul foyer dans la buanderie B et ouvre uniquement sa porte. La situation C place le seul foyer sur P2 et ouvre uniquement l’accès du parking au sas et à la cage A. Les deux fiches pédagogiques ont été adaptées.
- V sélectionne l’objet survolé sans le modifier. Les raccourcis acceptent les minuscules et les majuscules, y compris après un changement de scénario. Les ventilateurs ajoutés sur le plan sont éteints et conservent leur état lors des déplacements.

### v0.27.1

- Les six scénarios Standard visibles portent les numéros 01 à 06, dans le même ordre. Les anciens numéros 01, 03, 06, 07, 08 et 09 deviennent respectivement 01, 02, 03, 04, 05 et 06. Le scénario 10 RAMA reste en Expert. Les trois modèles masqués restent importables.
- Les ventilateurs sont éteints au départ, y compris les appareils prépositionnés et ceux des démonstrations. Après chargement, restauration ou réinitialisation, la mise en marche se fait avec l’interrupteur de chaque ventilateur. La pause conserve leur état.
- L’inspecteur indique « À l’arrêt » ou « En marche ». La coupe conserve la position du ventilateur extérieur à l’arrêt devant l’ouvrant visé.

## v0.28

### v0.28.0

- **S** active la sélection, **V** place un ventilateur, **A** ajoute une manche à air et **T** pose un stop-fumée. Les minuscules et les majuscules fonctionnent.
- La sortie de la manche peut dépasser la façade. Le simulateur vérifie les portes sur chaque tronçon et signale les passages impossibles à la pose, au déplacement ou à la fermeture d’une porte traversée.
- Un panache apparaît à la sortie de la manche selon le débit, la concentration de fumée et le vent. L’inspecteur affiche la masse extraite par seconde.
- La porte et la manche peuvent évacuer de la fumée simultanément. Avec un stop-fumée sur la porte traversée, seule la manche en fonctionnement peut y évacuer la fumée. L’entrée d’air extérieur reste réglable.

## v0.29

### v0.29.0

- Dans le scénario 02, la situation B démarre au R+1 avec un foyer unique dans la cuisine B. La porte de la chambre A est fermée. Les portes de l’appartement B vers le palier et du palier vers la cage sont ouvertes.
- La nouvelle situation C reprend le même départ. Une tentative d’ouverture de l’exutoire du R+2 signale sa panne. L’exutoire reste fermé et son débit reste nul, y compris après rechargement.
- Les fiches pédagogiques proposent de comparer les effets de la commande. Le scénario 01 reste inchangé.

## v0.30

### v0.30.0

- Les outils suivent directement le choix de la situation. Les indications sous les menus et les outils sont retirées, ainsi que l’export des mesures dans l’inspecteur.
- Chaque manche à air peut être sélectionnée sur le plan ou dans les équipements et supprimée indépendamment du ventilateur.
- Scénario 02. Au RDC, l’entrée est fermée et la porte entre le palier et la cage est ouverte dans les trois situations. Le cadrage est commun. Le foyer au R+1 apparaît entre la table et le plan de travail.
- Scénario 03. La nouvelle situation C permet de comparer le passage de fumée par la porte du local borgne et l’extraction vers l’extérieur avec un stop-fumée.

## v0.31

### v0.31.0

- Le sélecteur d’étage passe au-dessus des outils. La carte indique le nombre de niveaux, le nombre de volumes et la surface totale.
- Le scénario 02 devient « Immeuble R+1 avec exutoire ». En C, le foyer se situe sur le canapé du séjour B au R+1. L’exutoire du R+2 reste en panne.
- Le scénario 03 C démarre sans ventilateur ni manches, avec le garage fermé et la porte du local borgne ouverte.
- Dans les deux situations du scénario 04, les rampes ouvertes peuvent transporter les fumées chaudes vers le haut et l’air plus frais vers le bas, même à débit net nul.

### v0.31.1

- Suppression de la bande blanche entre la fumée intérieure et le panache extérieur sur le plan. Les contours des ouvrants restent visibles.
- Continuité de la fumée dans les sauts-de-loup et à la sortie des manches. Suppression du halo blanc sur les exutoires.
- Les calculs des débits et concentrations restent inchangés.

### v0.31.2

- Scénario 02, situation C au R+1. Le foyer se trouve sur le canapé du séjour A. La porte du hall A vers le palier est ouverte, celle de l’appartement B est fermée. La panne de l’exutoire est conservée.

## v0.32.0

- Le mode **Exercice Flux et fumée** reprend les 16 situations du mode Standard. Le moteur calcule les cinq premières minutes puis se met en pause à 05:00. Les modes Standard et Expert gardent leur départ à 00:00.
- Une frise de 15 minutes sous la légende s’allonge automatiquement par tranches de 5 minutes. Elle permet de revenir sur les instants simulés dans les trois modes. Reprendre ou intervenir depuis un instant passé remplace la suite.
- La jauge tient compte de la durée de combustion simulée lors de la préparation et des retours en arrière.

## v0.32.1

- Le menu des modes affiche désormais « Exercices · Flux et fumée ». Le départ reste en pause à 05:00.

## v0.32.2

- Le mode Exercices propose uniquement les dix situations avec foyer. Dans le menu et la fiche pédagogique, B devient A et C devient B. Les modes Standard et Expert conservent leur numérotation.

## v0.32.3

- La jauge affiche « Repères de l’exercice atteints » à la place de « Repères de relogement atteints », avec la mention « Ne vaut pas une autorisation de réintégrer les lieux ».
- L’onglet **Aide → Prise en main** indique les bons raccourcis : **S** pour la sélection et **V** pour le ventilateur. Il mentionne aussi **A**, **T** et **M**.
- Un message propose d’enregistrer les réglages modifiés avant d’ouvrir une autre situation, un autre scénario, une démonstration ou un fichier. Le navigateur demande aussi une confirmation avant de fermer ou de recharger la page.
- Les calculs restent inchangés.

## v0.33.0

- Nouveau scénario **07 · Bâtiment sur parking · Rez, S1, S2**, sans foyer. Les trois niveaux partagent le même repère et gardent la même échelle à l’écran. L’échelle du Rez est supposée à 1:500 et l’esquisse du parking est calée sur le contour souterrain du Rez.
- Chaque sous-sol a deux portes coupe-feu et un conduit d’exutoire séparé qui débouche dehors au niveau du Rez. Les exutoires sont fermés au départ.
- Les rampes relient le Rez à S1 et S1 à S2. Le patio est à l’air libre.

- **v0.33.1** — Les exutoires S1 et S2 du scénario 07 mesurent 1 × 1 m, prise et conduit compris.

## v0.34.0

Corrections issues de l’audit de la v0.32.2.

- Le rendement en CO augmente quand l’oxygène baisse. Les flammes s’éteignent sous 12 % vol. d’oxygène, limite réglable, et reprennent avec l’air. Les résultats diffèrent donc des versions précédentes.
- La jauge suit la concentration du volume le plus enfumé. Elle affiche une visibilité estimée et l’état du foyer.
- Annulation et rétablissement des réglages. Reprise des réglages non enregistrés après une fermeture.
- Rapport de débriefing imprimable.
- Affichage en une colonne sur téléphone, bandeau unique, textes agrandis et contrastes renforcés.
- La frise partage les mesures du multigaz entre ses points de reprise pour limiter la mémoire.
- Les tests s’exécutent sur GitHub à chaque envoi. Les versions HTML depuis la v0.32.3 sont rangées dans le dossier `claude`.

- **v0.34.1** — Scénario 07 corrigé d’après les photos et les réponses de l’auteur. Les exutoires S1 et S2 sont deux conduits côte à côte. Les portes coupe-feu couvrent l’allée seulement. À S1, l’entrée P arrive dans l’aile nord-est et la rampe vers S2 part de l’aile sud-est. Le local près de la rampe a une porte de sortie.
- **v0.34.2** — À S1, la rampe vers S2 est dessinée dans l’aile sud-est, à la place de trois places de parc.
- **v0.34.3** — À S1 et S2, les locaux de la face ouest n’ont plus d’étiquette sur le plan. Ils restent dans la liste des volumes.
- **v0.34.4** — À S1, la rampe vers S2 suit le tracé de l’auteur. Les locaux techniques et les gaines du noyau n’ont plus d’étiquette à S1 et S2.
- **v0.34.5** — À S1 et S2, un bloc avec un escalier et un local borde la rampe entre les deux niveaux, d’après les photos. À S2, les locaux du noyau ont une porte double près de la rampe. Les rampes ont deux voies, soit 6 m de large dans le calcul au lieu de 5 m.
- **v0.35.0** — Le scénario 07 propose deux situations avec foyer au S2, un véhicule conventionnel (B) et un véhicule électrique (C). Leur puissance évolue dans le temps. Puissance, énergie, suie et CO sont des moyennes d’essais publiés. Le fluorure d’hydrogène n’est pas calculé.
- **v0.35.1** — La sortie des exutoires S1 et S2 du scénario 07 est calculée au niveau du sol, car leurs grilles sont dans la pelouse. Elle était placée 3 m plus haut, ce qui surestimait le tirage. Les exercices enregistrés avant gardent l’ancienne hauteur. La fiche des situations B et C explique la fermeture manuelle de la porte coupe-feu sud du S1.
- **v0.36.0** — Le curseur de la frise se déplace dans les trois modes, en arrière comme en avant, à la souris, au doigt ou au clavier. Le plan suit le curseur pendant le déplacement. Après le dernier instant calculé, la simulation avance jusqu’au temps choisi. Dans la chronologie des mesures, le curseur se déplace aussi directement sur les courbes. Les calculs restent inchangés.
- **v0.36.1** — Scénario 07 élargi sur les trois niveaux à la demande de l’auteur : 2,50 m de plus dans l’allée sud et 6 m à l’angle sud-est. À S1, la rampe vers S2 a la même largeur que l’entrée du parking, environ 6,30 m. Les volumes des parkings augmentent, donc les fumées s’y diluent un peu plus. Les exercices enregistrés avant gardent l’ancien plan.
- **v0.36.2** — Scénario 07 : les places 41, 51, 61 et 71 sont supprimées à S1 et S2. Les autres places gardent leur numéro. Un exercice enregistré avec un ancien plan s’ouvre sans les tracés des rampes et des places obliques, qui ne correspondraient plus à ses murs.

## v0.37

- **v0.37.0** — Le plan 2D adopte un dessin d’architecte. Les façades sont plus épaisses que les cloisons, le mobilier est au trait et les sols des salles d’eau sont carrelés. Les ouvrants gardent leurs couleurs d’état. La hauteur sous plafond s’ajoute au nom des locaux quand la place le permet. Le bouton **Cotes** affiche les dimensions à l’axe des murs des scénarios 01 à 04. Dans le scénario 02, la cage cloisonnée passe de 3,00 à 4,40 m de profondeur pour contenir un escalier à demi-tour, et les paliers du RDC et du R+1 de 5,00 à 3,60 m. Ces volumes changent les concentrations calculées. Les résultats des autres scénarios du catalogue sont identiques à ceux de la v0.36.2. Un exercice enregistré avant garde sa cage de 3,00 m.

## v0.38

- **v0.38.0** — Nouveau mode **Vue 3D** dans tous les scénarios, par niveau ou pour l’immeuble entier. Les ouvrants, les foyers, les ventilateurs, les manches, les stop-fumée et les multigaz s’y manipulent comme sur le plan. La fumée y est indicative et aucune hauteur n’est chiffrée. La bibliothèque three.js 0.180.0 est embarquée, le fichier reste utilisable hors ligne et passe de 1,2 à 1,8 Mo. Le nom et la surface d’une pièce s’affichent seulement quand elle est sélectionnée, sur le plan comme en 3D. Le bouton **Grille** est supprimé. Les calculs sont inchangés.

## v0.39

- **v0.39.0** — L’application garde deux vues, **Plan 2D** et **Vue 3D**. La coupe verticale et la double vue sont retirées, avec leurs calques et leur tableau des volumes. Un exercice enregistré dans l’une de ces vues s’ouvre sur le plan. Les démonstrations s’ouvrent en 3D avec tous les niveaux, et le RAMA sur le plan. En 3D, un clic sur un étage de la vue **Immeuble** ouvre cet étage. Les cotes du plan sont masquées au départ. Dans le scénario 02, les WC des salles d’eau passent contre le mur du fond, aux proportions du scénario 01, et le lavabo est placé à côté de la porte. En 3D, les portes s’ouvrent du même côté que sur le plan. Les calculs sont inchangés.

## v0.40

- **v0.40.0** — Le scénario **Parking sur un niveau** est retiré du catalogue. Son local borgne est ajouté au R-1 du parking sur trois niveaux, avec sa situation C. Les scénarios Standard sont numérotés de 01 à 06 : les anciens 04, 05, 06 et 07 deviennent 03, 04, 05 et 06. RAMA garde le numéro 10. Les exercices enregistrés avec l’ancien parking s’ouvrent encore. Dans le scénario 06, les niveaux S1 et S2 s’appellent R-1 et R-2, aussi dans les exercices déjà enregistrés. En 3D, il n’y a plus de personnage dans le local sélectionné, seulement un contour rouge du volume. Un pompier apparaît avec le multigaz dans les mains. Dans le scénario 02, l’escalier monte de droite à gauche, sur le plan et en 3D. Le moteur de calcul est inchangé.
- **v0.40.1** — RAMA en 3D : l’escalier droit est contre le mur, et les deux escaliers sont en caillebotis avec un garde-corps. L’étage d’arrivée montre l’ouverture dans le plancher et sa barrière. L’escalier hélicoïdal s’arrête au R+2. Les escaliers des scénarios 03 et 06 reprennent l’escalier à demi-tour du scénario 02, sur le plan et en 3D. Au R+1, le plan place aussi l’escalier droit contre le mur nord. Les calculs sont inchangés.

## v1.1

- **v1.1.0** — Première version de la série 1, choisie par l’auteur à la suite de la v0.40.1. Il n’y a pas de v1.0. Elle réunit le plan d’architecte (v0.37), la vue 3D (v0.38 et v0.39) et le catalogue renuméroté (v0.40). Le scénario 02 « Immeuble R+1 avec exutoire » devient « Immeuble R+2 avec exutoire ». Dans le scénario 06, les portes coupe-feu sont ouvertes au départ dans les trois situations, donc aussi en A. Les rampes des parkings sont toujours ouvertes et ne figurent plus parmi les ouvrants. Un exercice enregistré avec une rampe fermée se rouvre avec la rampe ouverte. Le mode Standard n’a plus de choix de situation : chaque scénario s’y ouvre sans foyer. Les situations se choisissent en modes Exercices et Expert. Dans le scénario 03, la porte entre le parking et chaque cage est décalée de 2 m vers le sud, loin de l’escalier. Dans la RAMA en 3D, le foyer isolé est surélevé de 60 cm et sa porte est plus courte. Le calcul garde la porte de 2,00 m et le volume sans surélévation. Les équations du moteur sont inchangées.
- **v1.1.1** — RAMA : le calcul utilise la vraie géométrie du foyer isolé, avec un plancher surélevé de 60 cm, une porte de 1,40 m et un volume d’environ 9 m³ au lieu de 12 m³. Porte fermée, le feu manque d’air plus tôt : son pic passe de 311 à 257 kW et arrive à 14 min au lieu d’environ 15 min. Porte ouverte dès le départ, le pic passe de 502 à 443 kW. Un exercice enregistré avant cette version garde son ancienne géométrie, aussi en 3D. La hauteur sous plafond (HSP) n’apparaît plus dans les étiquettes des pièces et reste dans l’inspecteur. Sur un téléphone, la vue 3D recule assez pour montrer le scénario 06 en entier, et le bâtiment est centré au-dessus des boutons. Les équations du moteur et les résultats des autres scénarios sont inchangés.
- **v1.1.2** — Dans le scénario 03, la rampe entre les niveaux est en face de la porte du garage, entre les deux sauts-de-loup, et tourne à 90°. Elle est dessinée sur le plan et en 3D, en modes Standard et Exercices. Les places de parc qu’elle occupait sont retirées : il en reste 5 au R-1, puis 9 au R-2 et au R-3. Son tracé est schématique : sur environ 10 m pour 3 m de dénivelé, la pente est plus forte que dans un vrai parking. La section de passage utilisée par le calcul ne change pas, et les résultats non plus. Un exercice enregistré avant cette version garde l’ancienne rampe. La vitesse du temps se choisit entre ×1, ×5 et ×10. Le bouton **Plan et 3D** affiche les deux vues en même temps. Une hauteur sous plafond changée en Standard se retrouve dans le même scénario en Exercices, et inversement. En Exercices, elle se règle avant de démarrer, et les cinq premières minutes sont recalculées. Les ouvrants, les foyers et les ventilateurs restent propres à chaque mode.
- **v1.1.4** — Dans le scénario 03, la rampe prend moins de place : voie de 3 m, environ 25 m² au sol au lieu de 38 m². Au R-1, seule la partie droite est ouverte, en face de la porte du garage, et le virage à 90° passe sous la dalle. Les flèches indiquent les deux sens, car on monte et on descend par la même rampe. Il y a 10 places de parc à chaque niveau. Au R-1, la place P6 longe la porte du local borgne. Le tracé reste schématique : la pente de la partie ouverte est plus forte que dans un vrai parking, pour garder 1,9 m de passage sous la dalle. Les résultats du calcul ne changent pas. Un exercice enregistré avec une version précédente garde sa rampe.
- **v1.2.0** — Le foyer standard représente du mobilier rembourré, en Standard et en Exercices : 3,5 g de suie et 2 g de CO par MJ, extinction sous 16 % d’O₂ au lieu de 12 %. La visibilité baisse beaucoup plus vite et le feu faiblit plus tôt dans un logement fermé. Les résultats diffèrent donc des versions précédentes. Les foyers des parkings, les véhicules et la RAMA ne changent pas. Un exercice enregistré avec une version précédente garde ses réglages et ses résultats.
- **v1.3.0** — Dans les parkings des scénarios 03 à 06, un foyer placé est une voiture en feu, en Standard et en Exercices. L’inspecteur propose une voiture conventionnelle ou électrique. Sur le plan, la voiture entoure le symbole du foyer, s’aligne sur la place de parc et devient orange au départ du feu. En 3D, un modèle plus réaliste remplace les blocs. La puissance suit les essais publiés, comme dans le scénario 06. Les foyers des situations de départ et des exercices enregistrés ne changent pas.
- **v1.3.1** — La voiture des parkings est modélisée avec Blender, en versions conventionnelle et électrique : carrosserie galbée, vitrage, phares, joints de portes, jantes, reflets et ombres de contact. Le fichier pèse environ 0,46 Mo de plus. En 3D, un foyer en attente ne montre plus de flamme. Le calcul ne change pas.
- **v1.4.0** — Essai sur le scénario 02 : dans la vue 3D, le mobilier, les portes, les fenêtres, l’escalier et l’exutoire sont modélisés avec Blender, aux dimensions exactes du plan. Les sols ont un parquet ou un carrelage, avec une ombre de contact sous les meubles et le long des murs. Les couleurs d’état restent rouge fermé et vert ouvert. Le fichier passe d’environ 1,8 à 2,4 Mo. Les autres scénarios, les plans et les résultats du calcul ne changent pas.
- **v1.5.0** — Le rendu 3D réaliste s’étend aux scénarios 01, 03, 04, 05 et 06, en Standard et en Exercices. Les modèles faits avec Blender sont ajustés à chaque dimension du plan. Portes d’ascenseur, portes coupe-feu, portes de garage et cloisons de caves ont leur propre modèle. Les parkings ont un sol en béton et des places peintes en blanc. La RAMA garde son aspect. Un meuble sans modèle de taille voisine garde son volume simple. Avec la voiture de la v1.3.1, le fichier fait environ 2,9 Mo. Les plans et les résultats du calcul ne changent pas.
- **v1.5.1** — Le scénario 01 s’appelle « Appartement » dans tous les modes, dans la liste, au-dessus du plan et dans le rapport. Un exercice enregistré avec l’ancien nom se rouvre comme avant. Rien d’autre ne change.
- **v1.6.1** — Caves des scénarios 04 et 05, en Standard et en Exercices : les cloisons et les portes de cave sont en bois brun à claire-voie, sur le plan et en 3D. Les portes de cave s’ouvrent et se ferment, mais restent brunes. Fermées, elles laissent passer l’air, la fumée et la chaleur comme les cloisons voisines. La section libre des cloisons passe de 10 à 40 %, sur décision de l’auteur, et s’applique aussi aux portes. Avec un foyer nominal dans une cave du scénario 04 et toutes les portes fermées, à 10 min, la fumée du couloir passe de 43 à 109 mg/m³, celle des caves voisines de 44 à 79 mg/m³, et la température de la cave en feu de 150 à 103 °C. Les portes de la cage, de la buanderie et de la chaufferie ne changent pas, ni les résultats des autres scénarios. Un exercice enregistré avant cette version garde ses portes de cave pleines, ses cloisons à 10 % et ses résultats. Seul le dernier bâtiment affiché, repris à l’ouverture de l’application, reçoit les nouvelles caves. La v1.6.0, un essai à 10 %, n’a pas été publiée.
- **v1.6.2** — Le bouton qui affiche le plan et la 3D côte à côte s’appelle **2D et 3D**. Aucun calcul ne change.

## Récupération de la v0.20.3

Les sources de l’interface, du moteur et des plans ont été extraites du fichier `ECASMOKE-v0.20.3.html` fourni par l’auteur. Le dépôt conserve cet exemplaire à sa racine. La commande de compilation régénère un HTML identique à cet exemplaire. Le mode d’emploi et cet historique ont été reconstitués séparément.
