# ECASmoke · Mode d’emploi

## Ouvrir l’application

Ouvre `ECASMOKE-v0.24.0.html` dans ton navigateur. Sur un PC Windows, utilise **Ouvrir avec → Microsoft Edge** ou **Google Chrome**. Sur Mac, utilise **Ouvrir avec → Safari** dans le Finder. Le HTML contient tout le nécessaire pour fonctionner hors ligne.

## Préparer l’exercice

Choisis le **Mode de simulation**, un **Scénario** et sa **Situation de départ**. Le catalogue comprend neuf scénarios Standard et trois scénarios Expert, pour 26 situations. Le mode Standard couvre les exercices de flux et de fumées. Le mode Expert présente les essais de flashover et de backdraft, avec leurs références et leur chronologie, ainsi que le scénario des caissons du RAMA.

- Ouvre **Fiche pédagogique** dans l’inspecteur pour lire le descriptif, les conditions initiales, les objectifs et les points de vigilance de la situation.
- Utilise les flèches en haut des panneaux latéraux pour replier ou rouvrir chacun d’eux. Quand le panneau de préparation est replié, le choix du niveau reste accessible au-dessus du plan dans les scénarios à plusieurs étages.
- Les bandeaux, la barre de simulation et la légende s’affinent sur les fenêtres peu hautes pour laisser davantage de place au plan. Le plan s’ouvre à **100 %**, son cadrage de référence agrandi. Utilise **+** et **−** pour régler le zoom ou **Recentrer le plan** pour revenir à ce cadrage.
- Le menu **Niveau affiché** suit l’ordre des étages du haut vers le bas. Les niveaux positifs sont au-dessus du RDC, et les sous-sols sont en dessous. Les flèches **↑** et **↓** permettent de monter et de descendre dans le menu.
- Le plan affiche le nom et la surface en m² à la même taille. L’étiquette se place à l’intérieur de la pièce et tient compte des murs, des ouvrants et des équipements. Dans les petites pièces, le nom peut être abrégé ou remplacé par un repère numéroté. Quand la place le permet, le détail figure en marge.
- Ouvre **Locaux** sous le plan pour retrouver tous les noms complets et les surfaces du niveau et du bâtiment affichés, même en double vue. Clique sur une ligne, un repère ou son texte en marge pour sélectionner la pièce. Utilise **Échap** pour fermer la liste. Les locaux absents de l’image du plan sont repris sous le plan lors de l’export PNG.
- Pour les caves communicantes, le plan indique la surface totale du groupe. L’inspecteur distingue cette surface de celle de la partie sélectionnée.
- Sélectionne un local pour lire sa hauteur sous plafond et son volume dans l’inspecteur. L’inspecteur affiche la HSP en lecture seule. Par défaut, elle vaut 2,50 m aux niveaux de logements et 2,60 m aux niveaux de parking souterrain. Les autres locaux ont leurs cotes propres.
- Clique sur un ouvrant pour changer son état. Sélectionne-le dans la liste pour régler une ouverture partielle. Les portes, fenêtres et exutoires sont rouges quand ils sont fermés et verts quand ils sont ouverts. Les sauts-de-loup restent ouverts. Dans le scénario 08, l’inspecteur propose les réglages d’ouverture de la porte de garage.
- Les portes d’ascenseur et du monte-voitures se règlent sur **Ouvert** ou **Fermé**. À l’import d’une ancienne sauvegarde, une porte d’ascenseur entrouverte devient entièrement ouverte.
- Clique sur **Vent** en haut à droite pour régler sa vitesse avec le curseur et sa direction sur la rose des vents. La direction indique vers où souffle le vent. La température extérieure se règle dans le même panneau.
- Choisis **+ Foyer** ou **+ Ventilateur**, puis clique sur le plan. Utilise **Sélection** pour déplacer l’équipement et régler ses paramètres dans l’inspecteur. La corbeille et la touche **Suppr** (ou **Retour arrière** sur Mac) retirent l’équipement sélectionné. Dans un champ, la touche sert à effacer le texte.

## Observer la coupe

La barre du plan propose **Plan 2D**, **Coupe verticale** et **Double vue**. Fais glisser le séparateur pour agrandir un côté. En coupe, utilise −, le bouton de recentrage et +. Le mode plein écran agrandit la zone de simulation. Ces commandes conservent le temps de l’exercice.

Choisis **Schéma auto** pour voir tous les volumes ou **A-A** et **B-B** pour déplacer la ligne pointillée en double vue. Dans chaque local, les portes et fenêtres suivent leur position sur le plan. En **Schéma auto** et en **A-A**, lis le plan de gauche à droite. En **B-B**, lis-le du haut vers le bas. Les pièces situées les unes derrière les autres sont juxtaposées en mode automatique.

Les symboles au pied des locaux représentent des ouvrants projetés, parfois en dehors de la ligne de coupe. En **Double vue**, affiche le même étage et survole le symbole pour repérer son emplacement sur le plan. Agrandis la coupe avec **+** si les symboles sont très proches. Clique sur un ouvrant réglable pour le manœuvrer, sur un local pour le sélectionner ou sur un étage pour afficher son plan.

Dans la coupe, les flèches bleues représentent l’air frais et les orange les fumées ou gaz chauds. Les volumes sans fumée restent blancs. Le contour bleu repère l’étage actif. Un voile gris clair apparaît sous le plafond et s’étend vers le bas en fonçant quand la concentration augmente. Il s’éclaircit lors de l’évacuation. Ce dégradé donne une indication visuelle, sans mesure de la hauteur libre de fumée.

Pour observer la montée, ouvre **05 · Cage ouverte · avec exutoire**, situation B, puis **Coupe verticale**. Laisse l’exutoire fermé et compare les trois niveaux après deux minutes simulées. Dans une cage ouverte, des courants opposés peuvent coexister. Une cage ouverte ne signifie pas que toutes les portes des appartements sont ouvertes. Dans le scénario 04, ouvre aussi la porte de l’appartement A au RDC pour mettre le séjour en communication avec la cage.

Dans le scénario 08, chaque bâtiment possède un séjour de chaque côté de son noyau central aux niveaux de logements. Dans le scénario 09, l’accès au monte-voitures est dégagé aux deux niveaux de parking. Les places P7 et P17 sont retirées et les autres numéros sont conservés.

Ouvre **Calques → Tableau des volumes** pour retrouver la vue par niveaux. Chaque volume affiche son nom et sa concentration moyenne. Les colonnes suivent le plan de gauche à droite. Dans les scénarios 02 à 05, l’appartement A est à gauche, la cage d’escalier et le palier au centre, et l’appartement B à droite. Dans le scénario 08, chaque bâtiment conserve sa colonne, avec le parking commun au centre du R-1. Clique sur un volume pour afficher son niveau et le sélectionner dans l’inspecteur. Dans les résidences, les caves communicantes et leurs couloirs sont regroupés dans la coupe. Leur concentration est la masse totale de fumée divisée par le volume total de l’ensemble.

Dans les scénarios 02 à 05, la cuisine et le séjour de l’appartement B forment un seul volume de 31,2 m² à chaque étage, dans toutes les situations. Les fenêtres de la cage d’escalier donnent sur l’extérieur au R+1 et au R+2. Elles sont fermées au départ. Au R-1 du scénario 08, la porte d’accès aux caves de chaque bâtiment fait face à sa porte côté parking.

## Comparer les deux foyers du RAMA

Dans **Expert → 12 · RAMA · Caissons de formation**, choisis la situation **A** pour reconnaître les lieux avec les deux foyers éteints et les portes fermées. La situation **B** active les deux foyers et ouvre les portes intérieures. Les accès extérieurs restent fermés au départ. Les deux escaliers intérieurs assurent la communication entre les trois niveaux.

1. En **Double vue**, sélectionne le RDC, le R+1 ou le R+2. Choisis **Avant · RAMA** ou **Arrière · RAMA** pour retrouver les deux coupes du document. Pour voir le tracé sur le plan, coche **Calques → Ligne de coupe**.
2. Déplie **Foyers du RAMA** dans l’inspecteur. Clique sur un foyer pour afficher son étage. Les emplacements provisoires sont le R+1 pour le foyer ouvert et le R+2 pour le foyer fermé. Tu peux les déplacer, inverser les types et les activer séparément.
3. Règle la puissance, le débit de fumée, la réserve de combustible et la part de chaleur transmise à l’air. Pour un foyer fermé, indique aussi la part de fumées et de CO qui entre dans le local.
4. Clique sur **Démarrer**. Compare les apports directs à l’air en kW et en g/s et la température de la couche haute de chaque local. La coupe montre la température moyenne, qui peut être inférieure à celle de la couche haute. La concentration sur le plan en mg/m³ tient aussi compte des fumées venues d’autres locaux.

### Hypothèses à vérifier sur place

Le PDF du RAMA ne porte pas de cotes. Les longueurs intérieures retenues sont de 5,90 m et 12,03 m pour des conteneurs maritimes standard de 20 et 40 pieds, avec une largeur de 2,35 m et une hauteur intérieure de 2,39 m. L’écart entre planchers vaut 2,591 m. Les ouvertures, les découpes et les positions des foyers sont estimées. Le modèle ne déduit aucun doublage. Il représente les accès extérieurs à l’air libre et l’annexe est sans liaison intérieure.

Par défaut, chaque foyer reprend les réglages d’exercice d’ECASmoke, soit 800 kW, 0,45 g/s de particules et 600 MJ. La combustion ralentit quand l’oxygène du local diminue et s’arrête à épuisement du combustible. Le CO est calculé séparément. La part de chaleur transmise à l’air vaut initialement 20 %. Le reste de l’énergie ne fait pas l’objet d’un calcul détaillé des échanges avec les parois.

Au premier pas de la situation B, chaque foyer apporte donc 160 kW à son local. Le foyer ouvert y rejette 0,45 g/s. Le foyer fermé produit aussi 0,45 g/s, entièrement évacué dehors par hypothèse. Le modèle prélève l’oxygène dans chaque local. Il ne calcule ni le tirage d’un conduit ni un stockage de fumées dans le foyer. Pour une évacuation partielle, règle le pourcentage rejeté dans le local. Ces résultats servent à comparer des exercices et ne prédisent pas les conditions réelles au RAMA.

## Conditions thermiques et tirage

Dans le panneau de gauche, ouvre **Conditions thermiques**. Règle la température extérieure, la température intérieure initiale, l’effet de cheminée et le coefficient de décharge. Les boutons **Hiver**, **Mi-saison** et **Été** proposent des valeurs modifiables. Avant de démarrer, la hauteur sous plafond du niveau affiché est réglable dans les limites des ouvrants et de l’étage suivant. Le volume est recalculé. Pendant l’exercice, un changement de température extérieure agit progressivement sur les locaux. Réinitialise pour appliquer une nouvelle température intérieure initiale.

Le menu **Démonstrations** charge un nouvel exercice en double vue. Il propose l’équilibre thermique, l’hiver, le tirage inversé, l’influence de la hauteur sur deux, quatre ou huit niveaux, l’extraction mécanique et le bâtiment fermé.

Ouvre **Effet de cheminée** pour lire les températures, la hauteur, la pression théorique, les débits réels et les niveaux neutres estimés. Choisis une colonne si plusieurs sont présentes. Masque **Valeurs numériques** pour interroger les participants. Le sens réel peut changer sous l’effet du vent ou d’un ventilateur. Un tiret pour le plan neutre signifie que le modèle ne peut pas le situer.

## Lancer et analyser la simulation

Clique sur **Démarrer**, puis utilise **Pause**, **Reprendre** et **Vitesse du temps**. Sur le plan, les flèches de flux sont vertes pour la ventilation naturelle et bleues pour les flux liés à un ventilateur. Le bouton **Flux** contrôle leur affichage. **Fumées** affiche ou replie la texture de fumée. **Grille** active le quadrillage du plan.

Quand **Fumées** est activé, un panache apparaît aux ouvrants par lesquels sort de l’air enfumé. Son opacité suit la concentration de fumée, lisible en mg/m³ dans l’inspecteur de l’ouvrant. Le panache part dans le sens de la sortie et s’infléchit avec la direction et la vitesse du vent. À un exutoire, il monte au-dessus de l’ouvrant avant de dériver dans le vent. Un contre-courant peut produire un panache lorsque de l’air enfumé sort par le même ouvrant.

Pour tester l’aspiration, place un ventilateur dans le volume et oriente-le vers un ouvrant extérieur ouvert. Consulte **Captation du jet** dans l’inspecteur du ventilateur. Les flèches aux sauts-de-loup et aux exutoires suivent le débit net calculé. Clique sur un autre ouvrant pour lire son sens net et son contre-courant thermique. Le sens dépend des pressions, du vent, de la température et des voies d’air disponibles.

La puissance effective du foyer dépend de l’oxygène disponible et du combustible restant. Le réglage de puissance nominale sert de référence. La jauge en haut à gauche affiche la masse de fumée du bâtiment en grammes. Au départ, elle monte progressivement avec la combustion. Après l’arrêt, elle suit la fumée résiduelle et le repère de CO.

Ouvre **Chronologie des mesures** dans l’inspecteur pour suivre la puissance effective, la température, l’O₂, le CO et la fumée du volume sélectionné. La température est celle du volume en Standard et de la couche haute en Expert. Déplace le curseur pour relire les mesures. **Direct** ramène à l’instant simulé. Les traits pointillés marquent les changements d’ouverture et d’état des équipements.

### Multigaz

Choisis **Multigaz**, puis clique dans un volume. Tu peux aussi déposer l’outil sur le plan. Les mesures s’affichent sous la jauge d’efficience. Sélectionne le détecteur pour régler ses alarmes A1 et A2. Le CO est affiché en ppm et l’O₂ en % vol. Les voies H₂S et Ex affichent un tiret. Le bilan CO reprend les mesures du détecteur et le temps d’atteinte du repère pédagogique.

### Manches à air

Sélectionne un ventilateur et clique sur **Raccorder une manche**. Clique sur le plan pour placer sa sortie. Tu peux ajouter plusieurs manches successives, y compris en changeant de niveau. Le modèle suppose une perte de charge nulle pour les manches.

## Sauvegarder et comparer

- **Mémoriser le départ** conserve les réglages de l’exercice. **Restaurer le départ** les recharge et remet le temps et les fumées à zéro.
- **Enregistrer** sauvegarde la configuration au format JSON. **Charger** ouvre ce fichier. Les hauteurs, le climat, le mode, la coupe et les calques sont conservés. Le temps, les fumées et le journal des actions repartent de zéro.
- Dans **Effet de cheminée**, clique sur **Comparer l’effet de cheminée**. L’exercice se met en pause. Les deux relectures reprennent les mêmes changements aux mêmes instants. Au départ, le tableau présente une projection à 30 s sans nouvelle action. Compare pressions, débits, fumées, températures, retour du CO sous 20 ppm et retour au vert de la jauge. Les repères sont pédagogiques et ne suffisent jamais pour autoriser une réintégration.
- **Exporter les mesures** écrit les résultats numériques de l’exercice. Pour comparer deux essais, relève les mesures au même temps simulé avec un seul réglage modifié.

Les valeurs simulées servent à la formation et au débriefing. L’onglet **Aide → Limites du modèle** réunit l’avertissement pédagogique, les hypothèses du moteur et ses limites. Une décision de réintégration réelle repose sur les contrôles effectués sur place.
