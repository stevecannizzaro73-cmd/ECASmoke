# ECASmoke · Mode d’emploi

## Ouvrir l’application

Ouvre `ECASMOKE-v0.38.0.html` dans ton navigateur. Sur un PC Windows, utilise **Ouvrir avec → Microsoft Edge** ou **Google Chrome**. Sur Mac, utilise **Ouvrir avec → Safari** dans le Finder. Le HTML contient tout le nécessaire pour fonctionner hors ligne.

## Utiliser la frise sous le plan

En **Exercices · Flux et fumée**, choisis une situation et laisse le calcul se terminer. Le simulateur avance de 00:00 à **05:00** par pas de 0,1 s puis se met en pause. Le temps de préparation dépend du bâtiment et de l’ordinateur. Clique sur **Reprendre** pour intervenir. En Standard et en Expert, le départ reste à **00:00**.

La quantité de fumée, la température, le CO, l’oxygène et la réserve de combustible évoluent pendant les cinq minutes. Un foyer peut déjà avoir épuisé sa réserve. Les ventilateurs restent arrêtés jusqu’à leur mise en marche manuelle.

Dans les trois modes, déplace le curseur entre la légende et les commandes à la souris, au doigt ou avec les flèches du clavier. Le plan, la coupe et les mesures suivent le curseur sur les instants déjà simulés, en rose sur la frise. Une simulation en cours se met en pause.

Le curseur peut aussi aller plus loin que le dernier instant calculé, même avant d’avoir cliqué sur **Démarrer**. Relâche-le : le simulateur calcule la suite avec les réglages du dernier instant, puis s’arrête au temps choisi. **Arrêter ici** interrompt le calcul et garde le temps atteint.

La frise couvre **00:00 à 15:00** et s’allonge par tranches de 5 minutes dès que le temps simulé arrive au bout. Tu peux revenir à droite ou appuyer sur **Fin** pour retrouver le dernier instant. **Reprendre** ou modifier la situation depuis un instant antérieur remplace la suite de l’exercice. Pour consulter uniquement les valeurs sans changer la simulation, utilise la **Chronologie des mesures** dans l’inspecteur. Son curseur se déplace aussi en glissant directement sur les courbes.

La flèche de réinitialisation reprend les réglages actuels, ventilateurs à l’arrêt. En mode Exercices, les cinq premières minutes sont recalculées avec ces réglages. Utilise **Restaurer le départ** pour retrouver la configuration de départ.

## Préparer l’exercice

Choisis le **Mode de simulation**, un **Scénario** et sa **Situation de départ**. Le catalogue affiche 20 situations dans 8 scénarios. Le mode Standard regroupe les scénarios 01 à 07. **Exercices · Flux et fumée** reprend les scénarios 01 à 07 avec uniquement les douze situations comportant un foyer. La situation B du mode Standard devient A en mode Exercices et la C devient B. Les scénarios 01 et 04 proposent uniquement A. Les scénarios 02, 03, 05, 06 et 07 proposent A et B. Par exemple, le feu sur le canapé du séjour A du scénario 02 correspond à la situation C en Standard et B en Exercices. Les trois modèles masqués restent accessibles via **Charger** avec un exercice enregistré. Le mode Expert ouvre directement le scénario 10, **RAMA · Caissons de formation**, en situation A.

- Ouvre **Fiche pédagogique** dans l’inspecteur pour lire le descriptif, les conditions initiales, les objectifs et les points de vigilance de la situation.
- Utilise les flèches en haut des panneaux latéraux pour replier ou rouvrir chacun d’eux. Quand le panneau de préparation est replié, le choix du niveau reste accessible au-dessus du plan dans les scénarios à plusieurs étages.
- Les bandeaux, la barre de simulation et la légende s’affinent sur les fenêtres peu hautes pour laisser davantage de place au plan. Le plan s’ouvre à **100 %**, son cadrage de référence agrandi. Utilise **+** et **−** pour régler le zoom ou **Recentrer le plan** pour revenir à ce cadrage.
- Au-dessus des outils, la carte du bâtiment indique le nombre de niveaux, le nombre de volumes et la surface totale. Le menu **Niveau affiché** suit l’ordre des étages du haut vers le bas. Les niveaux positifs sont au-dessus du RDC, et les sous-sols sont en dessous. Les flèches **↑** et **↓** permettent de monter et de descendre dans le menu.
- Clique sur une pièce du plan pour afficher son nom et sa surface en m². Les autres pièces restent sans étiquette. Le texte se place à l’intérieur de la pièce et tient compte des murs, des ouvrants et des équipements. Dans les petites pièces, le nom peut être abrégé ou remplacé par un repère numéroté, avec le détail en marge quand la place le permet.
- L’étiquette indique aussi la hauteur sous plafond (HSP) quand elle tient dans la pièce sans couvrir le mobilier. Dans les scénarios 01 à 04, **Cotes** sous le plan affiche ou masque les dimensions, mesurées à l’axe des murs.
- Ouvre **Locaux** sous le plan pour retrouver tous les noms complets et les surfaces du niveau et du bâtiment affichés, même en double vue. Clique sur une ligne, un repère ou son texte en marge pour sélectionner la pièce. Utilise **Échap** pour fermer la liste. Les locaux absents de l’image du plan sont repris sous le plan lors de l’export PNG.
- Pour les caves communicantes, le plan indique la surface totale du groupe. L’inspecteur distingue cette surface de celle de la partie sélectionnée.
- Sélectionne un local pour lire sa hauteur sous plafond et son volume dans l’inspecteur. L’inspecteur affiche la HSP en lecture seule. Par défaut, elle vaut 2,50 m aux niveaux de logements et 2,60 m aux niveaux de parking souterrain. Les autres locaux ont leurs cotes propres.
- Clique sur un ouvrant pour changer son état. Sélectionne-le dans la liste pour régler une ouverture partielle. Les portes, fenêtres et exutoires sont rouges quand ils sont fermés et verts quand ils sont ouverts. Les sauts-de-loup restent ouverts. Dans le scénario 05, l’inspecteur propose les réglages d’ouverture de la porte de garage.
- Les portes d’ascenseur et du monte-voitures se règlent sur **Ouvert** ou **Fermé**. À l’import d’une ancienne sauvegarde, une porte d’ascenseur entrouverte devient entièrement ouverte.
- Clique sur **Vent** en haut à droite pour régler sa vitesse avec le curseur et sa direction sur la rose des vents. La direction indique vers où souffle le vent. La température extérieure se règle dans le même panneau.
- Choisis **+ Foyer** ou **+ Ventilateur**, puis clique sur le plan. Utilise **Sélection** pour déplacer l’équipement et régler ses paramètres dans l’inspecteur. La corbeille et la touche **Suppr** (ou **Retour arrière** sur Mac) retirent l’équipement sélectionné. Dans un champ, la touche sert à effacer le texte.

### Situations de départ du mode Standard

| Numéro | Scénario | Ancien numéro en v0.27.0 |
|---|---|---|
| 01 | Appartement | 01 |
| 02 | Immeuble R+1 avec exutoire | 03 |
| 03 | Parking sur un niveau | 06 |
| 04 | Parking sur trois niveaux | 07 |
| 05 | Résidence du R-1 au R+2 | 08 |
| 06 | Résidence du R-3 à l’attique | 09 |
| 07 | Bâtiment sur parking · Rez, S1, S2 | – |

Dans tous les scénarios Standard, la **situation A** commence sans foyer ni ventilateur. Les portes sont fermées sauf celle du palier vers la cage au RDC du scénario 02. Les sauts-de-loup, les liaisons entre niveaux et les cloisons ajourées conservent leur fonctionnement. Les exercices enregistrés conservent leurs réglages, avec tous les ventilateurs à l’arrêt au chargement.

Dans le **scénario 02**, les trois situations gardent le même cadrage. Au RDC, la porte d’entrée vers le palier est fermée et la porte du palier vers la cage est ouverte. Les situations **B** et **C** s’ouvrent au R+1. Le foyer de 1 200 kW se situe dans la [cuisine B en situation B](captures/v0.32.0/02-cuisine.png) et sur le [canapé du séjour A en situation C](captures/v0.32.0/02-canape.png). En B, la porte de l’appartement B vers le palier est ouverte et celle de A est fermée. En C, la porte du hall A vers le palier est ouverte et celle de B est fermée. Dans les deux situations, la porte de la chambre A reste fermée et celle du palier vers la cage est ouverte au R+1. Le ventilateur reste à l’arrêt au RDC.

Pour comparer les deux situations, ouvre dans chaque essai la porte d’entrée de l’immeuble au **RDC** pour permettre un apport d’air vers la cage. Lance la simulation et commande l’exutoire du **R+2** au même instant dans chaque essai. Sans entrée d’air, un exutoire ouvert peut avoir un débit nul dans ce modèle.

- En **B**, l’exutoire s’ouvre. Observe son débit et la concentration de fumée dans la cage.
- En **C**, la commande affiche « L’exutoire ne fonctionne pas. Il reste fermé. » Son débit reste nul. La simulation continue.

Dans le **scénario 03**, la [situation C](captures/v0.32.0/03-local.png) démarre avec un feu dans le local borgne. La porte du local vers le parking est ouverte et la porte de garage est fermée. Aucun ventilateur ni aucune manche ne sont en place. Observe le passage de la fumée vers le parking. Pour essayer une extraction, ouvre le garage et installe toi-même le ventilateur et les manches. Le stop-fumée sur la porte du local limite le passage aux entrées d’air depuis le parking.

Dans le **scénario 04**, les rampes ouvertes permettent la montée des fumées du R-3 au R-2 puis au R-1 lorsque les gaz du niveau inférieur sont plus chauds. Pour isoler cet effet, laisse le tirage thermique activé. En A, ajoute un foyer au R-3. En B, utilise le foyer existant et ferme les portes de la cage A. Compare les concentrations des trois niveaux dans la coupe.

Dans le **scénario 05**, deux autres situations commencent au R-1 sans ventilateur.

| Situation | Foyer unique | Seule porte ouverte |
|---|---|---|
| [B](captures/v0.32.0/05-laundry.png) | Buanderie B, 800 kW | Buanderie B vers le sas et la cage B |
| [C](captures/v0.32.0/05-p2.png) | Parking, place P2, 1 800 kW | Parking vers le sas et la cage A |

La porte du garage reste fermée dans les deux situations. Les puissances indiquées sont nominales et modifiables.

Dans le **scénario 07**, deux situations placent un véhicule en feu dans l’aile sud-est du S2. Les portes coupe-feu sont ouvertes et l’exutoire est fermé. L’état de départ des portes coupe-feu est une hypothèse.

| Situation | Puissance maximale | Maximum vers | Énergie | Suie | CO à l’air libre |
|---|---|---|---|---|---|
| **B · Véhicule conventionnel** | 4 240 kW | 24 min | 5 970 MJ | 1,5 g/MJ | 1,5 g/MJ |
| **C · Véhicule électrique** | 5 670 kW | 28 min | 6 850 MJ | 2,3 g/MJ | 1,5 g/MJ |

Ces valeurs sont des moyennes d’essais publiés sur des voitures, et les écarts d’un véhicule à l’autre sont importants. La puissance, la durée et l’énergie viennent d’une [synthèse d’essais](https://link.springer.com/article/10.1007/s10694-025-01701-5) (feu parti de l’habitacle). Le CO vient de l’INERIS (Lecocq et al., 2012) et du [rapport RISE 2020:90](https://ri.diva-portal.org/smash/get/diva2:1522149/FULLTEXT01.pdf), la suie de ce dernier. Le CO augmente quand l’oxygène manque, comme pour les autres foyers. Le fluorure d’hydrogène (HF) n’est pas calculé. La fumée peut monter au S1 par la rampe. Ferme à la main la porte coupe-feu sud du S1 pour la retenir dans l’aile sud-est de ce niveau. Ces données ne se modifient pas dans l’inspecteur. Le foyer peut être déplacé, retardé ou éteint.

### Raccourcis et ventilateurs

Les raccourcis fonctionnent en minuscules et en majuscules. Pendant la saisie dans un champ de texte ou de valeur, les touches restent disponibles pour écrire.

| Touche | Action |
|---|---|
| S | Activer **Sélection** et sélectionner l’objet survolé sur le plan sans modifier son état |
| F | Placer un foyer |
| V | Placer un ventilateur |
| A | Ajouter une manche à air à un ventilateur existant |
| T | Poser un stop-fumée |
| M | Placer un multigaz |
| H | Déplacer le plan |
| Échap | Revenir à **Sélection** |

**Tous les ventilateurs sont éteints au départ**, en Standard comme en Expert. Cela vaut pour un appareil ajouté sur le plan, un appareil déjà placé dans une situation et la démonstration d’extraction mécanique. Le bouton **Démarrer** lance la simulation sans mettre les ventilateurs en marche.

Sélectionne le ventilateur, règle son orientation et active son interrupteur dans l’inspecteur. Chaque appareil se commande séparément. Le déplacement et la pause conservent son état. Charger, restaurer ou réinitialiser un exercice arrête tous les ventilateurs et conserve leur position, leur orientation et leur vitesse de consigne.

## Observer en 3D

**Vue 3D** affiche le niveau choisi en maquette, dans tous les scénarios. Fais glisser pour tourner autour, utilise la molette ou **+** et **−** pour zoomer, et le clic droit pour déplacer la vue. Les boutons **Trois quarts**, **Rasante** et **Dessus** replacent la caméra. **Immeuble** montre tous les niveaux, écartés les uns des autres pour rester lisibles. Les murs tournés vers toi s’effacent.

Les commandes sont celles du plan. Clique sur une pièce pour afficher son nom, sa surface et sa concentration de fumée, et sur une porte ou une fenêtre pour la manœuvrer. Les foyers, les ventilateurs, les manches, les stop-fumée et les multigaz se placent sur le niveau affiché avec les outils du panneau de gauche. Le sapeur-pompier de 1,75 m donne l’échelle.

La fumée reprend l’aspect indicatif de la coupe, d’après la concentration moyenne du local. **Sa hauteur n’est pas calculée et ne doit pas être lue sur la maquette.** La vue 3D demande WebGL 2. S’il manque, un message l’indique et les autres vues restent utilisables.

## Observer la coupe

La barre du plan propose **Plan 2D**, **Coupe verticale**, **Double vue** et **Vue 3D**. Fais glisser le séparateur pour agrandir un côté. En coupe, utilise −, le bouton de recentrage et +. Le mode plein écran agrandit la zone de simulation. Ces commandes conservent le temps de l’exercice.

Choisis **Schéma auto** pour voir tous les volumes ou **A-A** et **B-B** pour déplacer la ligne pointillée en double vue. Dans chaque local, les portes et fenêtres suivent leur position sur le plan. En **Schéma auto** et en **A-A**, lis le plan de gauche à droite. En **B-B**, lis-le du haut vers le bas. Les pièces situées les unes derrière les autres sont juxtaposées en mode automatique.

Les symboles au pied des locaux représentent des ouvrants projetés, parfois en dehors de la ligne de coupe. En **Double vue**, affiche le même étage et survole le symbole pour repérer son emplacement sur le plan. Agrandis la coupe avec **+** si les symboles sont très proches. Clique sur un ouvrant réglable pour le manœuvrer, sur un local pour le sélectionner ou sur un étage pour afficher son plan.

Dans la coupe, les flèches bleues représentent l’air frais et les orange les fumées ou gaz chauds. Les volumes sans fumée restent blancs. Le contour bleu repère l’étage actif. Un voile gris clair apparaît sous le plafond et s’étend vers le bas en fonçant quand la concentration augmente. Il s’éclaircit lors de l’évacuation. Ce dégradé donne une indication visuelle, sans mesure de la hauteur libre de fumée.

Pour observer la montée, ouvre **02 · Immeuble R+1 avec exutoire**, situation B. Ouvre la porte d’entrée au RDC. Active le ventilateur dans l’inspecteur puis choisis **Coupe verticale**. Laisse l’exutoire fermé et compare les trois niveaux après deux minutes simulées.

Dans le scénario 05, chaque bâtiment possède un séjour de chaque côté de son noyau central aux niveaux de logements. Dans le scénario 06, l’accès au monte-voitures est dégagé aux deux niveaux de parking. Les places P7 et P17 sont retirées et les autres numéros sont conservés.

Ouvre **Calques → Tableau des volumes** pour retrouver la vue par niveaux. Chaque volume affiche son nom et sa concentration moyenne. Les colonnes suivent le plan de gauche à droite. Dans le scénario 02, l’appartement A est à gauche, la cage d’escalier et le palier au centre, et l’appartement B à droite. Dans le scénario 05, chaque bâtiment conserve sa colonne, avec le parking commun au centre du R-1. Clique sur un volume pour afficher son niveau et le sélectionner dans l’inspecteur. Dans les résidences, les caves communicantes et leurs couloirs sont regroupés dans la coupe. Leur concentration est la masse totale de fumée divisée par le volume total de l’ensemble.

Dans le scénario 02, la cuisine et le séjour de l’appartement B forment un seul volume de 31,2 m² à chaque étage, dans toutes les situations. Les fenêtres de la cage d’escalier donnent sur l’extérieur au R+1 et au R+2. Elles sont fermées au départ. Au R-1 du scénario 05, la porte d’accès aux caves de chaque bâtiment fait face à sa porte côté parking.

## Comparer les deux foyers du RAMA

Choisis **Expert → 10 · RAMA · Caissons de formation**. Le plan coté place les deux foyers au rez-de-chaussée. Au R+1, le **Grand volume** donne sur la galerie des escaliers. Le R+1 et le R+2 restent libres pour les exercices avec foyer mobile.

La situation **A · Foyer isolé** s’ouvre en double vue sur la coupe arrière, portes fermées. Seul le **foyer isolé** (carré vert) est activé. Il contient **deux palettes EURO de 25 kg**, soit 50 kg. Le foyer ouvert du caisson sud reste éteint. Un tiret apparaît dans son carré bleu. Il ne consomme rien et ne produit ni chaleur, ni fumée, ni CO.

Dans la coupe **Avant · RAMA**, clique sur **Voir le caisson nord** (ou **Voir le nord** sur un petit écran) à droite du caisson sud. La coupe arrière s’affiche avec le caisson nord sélectionné et le foyer isolé visible. La porte conserve son état.

Le double contour du foyer isolé représente son isolation. En coupe arrière, le foyer apparaît en bas à droite et la porte est représentée à mi-hauteur. Ces repères graphiques ne changent ni le volume utile ni les échanges calculés.

### Régler la charge et observer les échanges

1. Dans l’inspecteur du foyer isolé, utilise **−** et **+** pour modifier le nombre de palettes. La masse, l’énergie théorique et la réserve initiale sont recalculées. La barre indique le pourcentage de la réserve encore disponible. Modifier la charge en cours d’exercice conserve l’énergie déjà consommée.
2. Clique sur **Démarrer**. Porte fermée, la fumée et le CO produits restent dans le compartiment. L’oxygène disponible diminue et la puissance effective baisse. Ouvre **Chronologie des mesures** pour suivre ces évolutions.
3. Clique sur **Ouvrir la porte du foyer isolé** dans l’inspecteur ou sur la porte du plan ou de la coupe. Le battant s’ouvre dans le caisson nord. Observe les échanges d’air, de fumée, de CO et de chaleur entre les deux volumes. La fermeture interrompt les échanges par cette porte. Les produits déjà transférés restent présents.
4. Déplie **Foyers du RAMA** pour comparer les apports de chaleur en kW et de particules en g/s, la concentration locale de fumée en mg/m³, le CO en ppm et la température de la couche haute en °C. La coupe affiche la température moyenne du local.
5. Pour étudier le foyer ouvert seul, désactive le foyer isolé puis sélectionne le foyer bleu et active son interrupteur. Chaque foyer dispose de sa propre charge, réglée par défaut à deux palettes. Les deux interrupteurs peuvent rester activés pour un exercice simultané.

Le profil **Manuel** permet de retrouver les réglages de réserve, de fumée et de CO du foyer. Le profil **Palette EURO** utilise uniquement les rendements du bois pour la fumée et le CO. **Enregistrer** conserve le choix et le nombre de palettes de chaque foyer. **Charger** préserve les réglages manuels des anciens exercices, y compris la situation B.

### Courbe du foyer sur palettes

Dans les nouveaux exercices RAMA, chaque foyer suit son propre temps de combustion. L’allumage progresse linéairement jusqu’à 1 % de la puissance nominale en 10 s. La croissance suit ensuite le carré du temps divisé par 100 s, jusqu’au plein développement théorique à 100 s. La puissance de référence décroît sous 20 % de réserve, en proportion de la racine carrée de la fraction restante divisée par 0,20. L’oxygène limite la puissance effective pendant les quatre phases.

Ces durées et ce seuil sont des hypothèses pédagogiques. Consulte la puissance effective et la chronologie pour observer l’effet du confinement. L’arrêt suspend la progression sans recharger le foyer. Les exercices enregistrés avant la v0.26 et le profil Manuel conservent la loi précédente.

### Calcul de la charge de bois

Les coefficients sont extrapolés des [essais NIST/NRC sur les combustibles mobiles, tableau des rendements, ligne *Pallet*](https://github.com/firemodels/fds/blob/master/Manuals/FDS_Validation_Guide/Experiment_Chapter.tex#L2133-L2193). Ces essais sous hotte portaient sur des palettes en pin d’environ 16 kg à moins de 5 % d’humidité. La masse de 25 kg par palette EURO est une hypothèse propre à cet exercice.

- Deux palettes représentent 50 kg × 17,2 MJ/kg, soit **860 MJ théoriques**. Avec une fraction résiduelle estimée à 5,9 %, la réserve utilisable est de **809,26 MJ** au départ.
- Le nombre de palettes modifie la réserve. La puissance nominale reste un réglage indépendant de **800 kW** par défaut. L’oxygène et la réserve limitent la puissance effective. La part de chaleur transmise à l’air est réglée à 20 % et peut être modifiée.
- À chaque pas, l’énergie dégagée détermine la masse consommée. Chaque kilogramme consommé produit dans le modèle 3,3 g de suies et 31 g de CO. Les suies représentent les particules de fumée. Les deux masses sont calculées séparément et circulent avec les flux d’air.

Entre 18 et 12 % vol. d’oxygène, le rendement en CO passe progressivement de sa valeur à l’air libre à 0,24 g par gramme de combustible, moyenne d’essais après embrasement généralisé. La plage d’oxygène est un choix d’exercice, sans étalonnage. Un débit de CO fixé à la main ne suit pas cette loi. Le rendement en suies reste fixe et l’humidité n’est pas prise en compte.

Sous 12 % vol. d’oxygène, les flammes s’arrêtent. Des braises subsistent à 2 % de la puissance au plus et produisent encore du CO. Si de l’air revient, le feu reprend. Le réglage **Extinction sous O₂** se trouve dans **Conditions thermiques**. À 0 %, l’extinction est désactivée. Il ne calcule ni la conduction à travers les parois ni le rayonnement détaillé. Les températures et concentrations sont des estimations pédagogiques sans étalonnage au RAMA.

### Cotes et hypothèses

Le fichier *Plan caisson-vierge* fournit les cotes horizontales. Les modules de 6,06 × 2,44 m mesurent 5,86 × 2,24 m à l’intérieur. Le caisson sud mesure 9,80 × 2,24 m utiles. Au R+1, la largeur utile est estimée à 7,115 m d’après la cote hors tout de 7,315 m et les deux parois extérieures de 10 cm. Le calcul des volumes utilise les surfaces intérieures et une hauteur supposée de 2,39 m. Le dénivelé entre planchers reste de 2,591 m.

Le carré vert et sa porte ne sont pas cotés. Le compartiment est estimé à 2,24 × 2,24 m et la porte à 0,98 × 2,00 m. La longueur de la prolongation nord est estimée à 5,86 m utiles. Les découpes, certains ouvrants et les sections de passage des escaliers sont approximatifs.

Les anciens exercices Flashover et Backdraft restent accessibles avec **Charger** depuis leurs fichiers JSON. Les exercices RAMA enregistrés en v0.24.0 gardent leur plan et leurs réglages d’origine. Pour utiliser le plan coté, charge une situation du scénario 10 depuis le catalogue.

## Conditions thermiques et tirage

Dans le panneau de gauche, ouvre **Conditions thermiques**. Règle la température extérieure, la température intérieure initiale, l’effet de cheminée et le coefficient de décharge. Les boutons **Hiver**, **Mi-saison** et **Été** proposent des valeurs modifiables. Avant de démarrer, la hauteur sous plafond du niveau affiché est réglable dans les limites des ouvrants et de l’étage suivant. Le volume est recalculé. Pendant l’exercice, un changement de température extérieure agit progressivement sur les locaux. Réinitialise pour appliquer une nouvelle température intérieure initiale.

Le menu **Démonstrations** charge un nouvel exercice en double vue. Il propose l’équilibre thermique, l’hiver, le tirage inversé, l’influence de la hauteur sur deux, quatre ou huit niveaux, l’extraction mécanique et le bâtiment fermé.

Ouvre **Effet de cheminée** pour lire les températures, la hauteur, la pression théorique, les débits réels et les niveaux neutres estimés. Choisis une colonne si plusieurs sont présentes. Masque **Valeurs numériques** pour interroger les participants. Le sens réel peut changer sous l’effet du vent ou d’un ventilateur. Un tiret pour le plan neutre signifie que le modèle ne peut pas le situer.

## Lancer et analyser la simulation

Clique sur **Démarrer**, puis utilise **Pause**, **Reprendre** et **Vitesse du temps**. Sur le plan, les flèches de flux sont vertes pour la ventilation naturelle et bleues pour les flux liés à un ventilateur. Le bouton **Flux** contrôle leur affichage. **Fumées** affiche ou replie la texture de fumée.

Quand **Fumées** est activé, un panache apparaît aux ouvrants par lesquels sort de l’air enfumé. La fumée reste visible au passage du mur, sous les contours de l’ouvrant. Son opacité suit la concentration de fumée, lisible en mg/m³ dans l’inspecteur de l’ouvrant. Le panache part dans le sens de la sortie et s’infléchit avec la direction et la vitesse du vent. À un exutoire, il monte au-dessus de l’ouvrant avant de dériver dans le vent. Un contre-courant peut produire un panache lorsque de l’air enfumé sort par le même ouvrant.

Pour tester l’aspiration, place un ventilateur dans le volume et oriente-le vers un ouvrant extérieur ouvert. Active le ventilateur puis consulte **Captation du jet** dans l’inspecteur du ventilateur. Les flèches aux sauts-de-loup et aux exutoires suivent le débit net calculé. Clique sur un autre ouvrant pour lire son sens net et son contre-courant thermique. Le sens dépend des pressions, du vent, de la température et des voies d’air disponibles.

La puissance effective du foyer dépend de l’oxygène disponible et du combustible restant. Le réglage de puissance nominale sert de référence. La jauge en haut à gauche affiche la concentration du volume le plus enfumé en mg/m³ et une visibilité estimée. La visibilité est la distance à laquelle un repère réfléchissant reste visible, calculée à partir des suies. La jauge est verte à partir de 20 m de visibilité dans chaque volume, foyer éteint et CO sous 20 ppm partout. La masse totale de fumée reste affichée dans l’inspecteur.

Ouvre **Chronologie des mesures** dans l’inspecteur pour suivre la puissance effective, la température, l’O₂, le CO et la fumée du volume sélectionné. La température est celle du volume en Standard et de la couche haute en Expert. Déplace le curseur pour relire les mesures. **Direct** ramène à l’instant simulé. Les traits pointillés marquent les changements d’ouverture et d’état des équipements.

### Multigaz

Choisis **Multigaz**, puis clique dans un volume. Tu peux aussi déposer l’outil sur le plan. Les mesures s’affichent sous la jauge d’efficience. Sélectionne le détecteur pour régler ses alarmes A1 et A2. Le CO est affiché en ppm et l’O₂ en % vol. Les voies H₂S et Ex affichent un tiret. Le bilan CO reprend les mesures du détecteur et le temps d’atteinte du repère pédagogique.

### Manches à air

1. Ouvre les portes sur le trajet avec **S**. Place le ventilateur dans le volume à désenfumer avec **V**. Il est à l’arrêt.
2. Appuie sur **A** ou clique sur **Raccorder une manche**. Chaque clic ajoute un tronçon droit. Place un raccord à chaque changement de direction et avant de sortir à un autre niveau. Le modèle ne déduit aucune perte de charge dans les manches.
3. Clique au centre de la porte extérieure pour faire dépasser la manche d’environ 80 cm, ou directement dehors dans l’axe de la porte. Un message signale une porte fermée ou un mur sur le trajet. Pour fermer une porte traversée, déplace ou retire d’abord la manche.
4. Mets le ventilateur en marche dans l’inspecteur. Avec le calque de fumée actif, le panache suit la direction du dernier tronçon puis le vent. Sa densité dépend de la concentration dans le volume d’aspiration. L’inspecteur indique le débit d’air en m³/h et la masse de fumée extraite par seconde en g/s. Le calcul nécessite un diamètre de raccordement connu (BATFAN ou MT236).

Pour supprimer une manche, passe en sélection avec **S** et clique sur son tracé ou son nom dans **Équipements**. Utilise la corbeille, **Suppr** ou **Retour arrière**. Le ventilateur reste en place. Si le nouveau trajet traverse un obstacle, retire les manches depuis la sortie.

**Sans stop-fumée**, la fumée peut sortir à la fois par la manche et par la porte. Si la porte sert uniquement d’entrée d’air, seul le panache de la manche apparaît.

**Avec un stop-fumée**, appuie sur **T** puis clique sur la porte traversée. Le modèle suppose que la fumée ne passe plus autour de la manche. À une porte extérieure, une entrée d’air reste possible selon le réglage de réduction. À une porte intérieure, les échanges directs sont bloqués, sauf pour l’entrée d’air du local borgne du scénario 03. Sans apport d’air suffisant, le débit d’extraction diminue. À l’arrêt du ventilateur, la manche n’évacue plus de fumée. Les autres ouvrants gardent leurs propres débits.

[Voir l’extraction par une manche avec stop-fumée dans le scénario 01](captures/v0.28.0/extraction-manche.png)

## Sauvegarder et comparer

- **Mémoriser le départ** conserve les réglages de l’exercice. **Restaurer le départ** les recharge au temps de départ du mode choisi.
- **Annuler** et **Rétablir** reviennent sur les derniers réglages, avec les boutons du bandeau ou **Ctrl+Z** et **Ctrl+Maj+Z**. Le temps simulé et les fumées ne reculent pas. Utilise la frise pour revenir dans le temps.
- Les réglages non enregistrés sont copiés dans le navigateur de l’appareil. Après une fermeture accidentelle, un bandeau propose de les reprendre. L’exercice repart alors de son début. Cette copie peut manquer en navigation privée ou si le navigateur refuse le stockage. **Enregistrer** reste la sauvegarde à conserver.
- **Rapport** réunit le plan, les réglages, les actions, les valeurs extrêmes par volume, les courbes et les mesures du multigaz. Ajoute tes observations, puis imprime ou enregistre en PDF. Les observations s’effacent à la réinitialisation ou au changement d’exercice.
- **Enregistrer** sauvegarde la configuration au format JSON. **Charger** ouvre ce fichier. Les hauteurs, le climat, le mode, la coupe et les calques sont conservés. Le journal des actions et les états de la frise ne sont pas enregistrés. Le mode Exercices recalcule les cinq minutes à chaque chargement.
- Si des réglages ne sont pas enregistrés, un message s’affiche avant l’ouverture d’un autre exercice. Tu peux annuler, continuer sans enregistrer ou enregistrer puis continuer. Changer de mode conserve les réglages tant que la page reste ouverte.
- Dans **Effet de cheminée**, clique sur **Comparer l’effet de cheminée**. L’exercice se met en pause. Les deux relectures reprennent les mêmes changements aux mêmes instants. Au départ, le tableau présente une projection à 30 s sans nouvelle action. Compare pressions, débits, fumées, températures, retour du CO sous 20 ppm et retour au vert de la jauge. Les repères sont pédagogiques et ne suffisent jamais pour autoriser une réintégration.

Les valeurs simulées servent à la formation et au débriefing. L’onglet **Aide → Limites du modèle** réunit l’avertissement pédagogique, les hypothèses du moteur et ses limites. Une décision de réintégration réelle repose sur les contrôles effectués sur place.
