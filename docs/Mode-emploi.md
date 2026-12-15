# ECASmoke · Mode d’emploi

## Ouvrir l’application

Ouvre `ECASMOKE-v0.24.7.html` dans ton navigateur. Sur un PC Windows, utilise **Ouvrir avec → Microsoft Edge** ou **Google Chrome**. Sur Mac, utilise **Ouvrir avec → Safari** dans le Finder. Le HTML contient tout le nécessaire pour fonctionner hors ligne.

## Préparer l’exercice

Choisis le **Mode de simulation**, un **Scénario** et sa **Situation de départ**. Le catalogue comprend 21 situations réparties sur 10 scénarios. Le mode Standard regroupe les scénarios 01 à 09. Le mode Expert ouvre directement le scénario 10, **RAMA · Caissons de formation**, en situation A.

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

Choisis **Expert → 10 · RAMA · Caissons de formation**. Le plan coté place les deux foyers au rez-de-chaussée. Au R+1, le **Grand volume** donne sur la galerie des escaliers. Le R+1 et le R+2 restent libres pour les exercices avec foyer mobile.

La seule situation de départ est **A · Reconnaissance, portes fermées**. Les deux foyers sont éteints. Les anciens fichiers JSON de la situation B restent accessibles avec **Charger** et conservent leurs réglages.

Dans la coupe **Avant · RAMA**, clique sur **Voir le caisson nord** (ou **Voir le nord** sur un petit écran) à droite du caisson sud. La coupe arrière s’affiche avec le caisson nord sélectionné et le foyer isolé visible. La porte conserve son état.

Le double contour du foyer isolé représente son isolation. En coupe arrière, le foyer apparaît en bas à droite et la porte est représentée à mi-hauteur. Ces repères graphiques ne changent ni le volume utile ni les échanges calculés.

### Observer les échanges

1. En **Double vue**, déplie **Foyers du RAMA** dans l’inspecteur. Le **carré bleu** repère le foyer ouvert au fond du caisson sud. Clique sur sa ligne pour afficher la coupe avant. Active ce foyer avec son interrupteur si tu souhaites comparer les deux foyers.
2. Clique sur la ligne du **carré vert** pour afficher le foyer isolé en coupe arrière. Active le foyer isolé avec son interrupteur, puis démarre la simulation. Porte fermée, les fumées et le CO produits restent dans le compartiment et l’oxygène disponible diminue.
3. Clique sur **Ouvrir la porte du foyer isolé** dans l’inspecteur ou sur la porte du plan ou de la coupe. Le battant s’ouvre dans le caisson nord. Observe les échanges d’air, de fumée, de CO et de chaleur entre ces volumes. Refermer la porte interrompt ces échanges. Les fumées qui ont déjà circulé restent dans les volumes concernés jusqu’à leur évacuation.
4. Compare les apports directs en kW et g/s, la concentration locale de fumée en mg/m³ et la température de la couche haute en °C. La coupe affiche la température moyenne du local. Le carré indique le type de foyer. La couleur du trait de porte indique son état.

### Cotes et hypothèses

Le fichier *Plan caisson-vierge* fournit les cotes horizontales. Les modules de 6,06 × 2,44 m mesurent 5,86 × 2,24 m à l’intérieur. Le caisson sud mesure 9,80 × 2,24 m utiles. Au R+1, la largeur utile est estimée à 7,115 m d’après la cote hors tout de 7,315 m et les deux parois extérieures de 10 cm. Le calcul des volumes utilise les surfaces intérieures et une hauteur supposée de 2,39 m. Le dénivelé entre planchers reste de 2,591 m.

Le carré vert et sa porte ne sont pas cotés. Le compartiment est estimé à 2,24 × 2,24 m et la porte à 0,98 × 2,00 m. La longueur de la prolongation nord est estimée à 5,86 m utiles. Les découpes, certains ouvrants et les sections de passage des escaliers sont approximatifs.

Chaque foyer reprend les valeurs d’exercice de 800 kW, 0,45 g/s de particules et 600 MJ, avec 20 % de chaleur transmise à l’air. Ces réglages sont modifiables. La combustion dépend de l’oxygène disponible et du combustible restant. Le CO est calculé séparément. Le modèle ne calcule pas la conduction à travers la paroi du compartiment ni le rayonnement détaillé. Ces estimations pédagogiques ne prédisent pas les conditions réelles au RAMA.

Les anciens exercices Flashover et Backdraft restent accessibles avec **Charger** depuis leurs fichiers JSON. Les exercices RAMA enregistrés en v0.24.0 gardent leur plan et leurs réglages d’origine. Pour utiliser le plan coté, charge une situation du scénario 10 depuis le catalogue.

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
