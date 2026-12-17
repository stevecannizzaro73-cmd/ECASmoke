# La coupe verticale dans ECASmoke v0.28.0

## Choisir le cadrage

Dans la barre au-dessus du bâtiment, sélectionne **Plan 2D**, **Coupe verticale** ou **Double vue**. En double vue, le plan occupe initialement 60 % de la largeur utile. Déplace le séparateur ou utilise ses touches ← et →. Un double-clic rétablit 60/40. Un clic sur l’icône du plan ou de la coupe agrandit cette vue seule. La quatrième icône bascule l’espace de simulation en plein écran.

La coupe s’adapte au bâtiment. Les boutons − et + changent son zoom. Après agrandissement, déplace-la par glissement. Le bouton central rétablit le cadrage d’ensemble. Pour les grands bâtiments, commence par agrandir la coupe seule.

## Choisir les locaux visibles

- **Schéma auto** présente les volumes par étage, de gauche à droite, avec les cages et circulations. Les largeurs sont adaptées à la place disponible. Les caves communicantes restent regroupées. Le survol du groupe donne son volume et sa concentration moyenne. Le clic sélectionne le local de référence du groupe.
- **A-A · Longitudinale** coupe les polygones des locaux suivant l’axe horizontal du plan. En double vue, fais glisser la ligne pointillée de haut en bas.
- **B-B · Transversale** effectue la coupe perpendiculaire. Déplace la ligne de gauche à droite. Les flèches du clavier et le curseur sous la coupe permettent aussi ce réglage.

## Repérer une porte ou une fenêtre

Dans chaque pièce, les symboles suivent la position des ouvrants sur le plan. En schéma automatique et en A-A, la gauche de la coupe correspond à la gauche du plan. En B-B, elle correspond au haut du plan. À coordonnée égale, le second axe du plan départage les symboles. L’ordre des éléments dans le fichier n’intervient plus.

Ainsi, au RDC du scénario 06 en schéma automatique, la fenêtre de gauche du bureau sud commande la fenêtre ouest et celle de droite commande la fenêtre est. Les symboles de deux ouvrants proches peuvent être légèrement espacés pour faciliter le clic. Le schéma automatique juxtapose les locaux et ne conserve pas les distances entre pièces.

La ligne s’applique à tous les niveaux dans le même repère. Certains locaux peuvent être hors du tracé. Les ouvrants et les équipements des volumes représentés sont projetés, même décalés par rapport à la ligne. Les symboles sur les dalles identifient des ouvrants et ne signifient pas qu’une trémie existe. Clique sur l’ouvrant pour contrôler les deux volumes reliés dans l’inspecteur. Les traits foncés représentent les limites des volumes et les dalles. Le dessin ne détermine pas le caractère porteur d’un mur.

## Manipuler l’exercice

Clique sur le nom d’un étage ou sur un local pour afficher son plan. Le contour bleu repère l’étage actif et les pointillés rouges indiquent la sélection. Le survol rapproche les deux représentations. Un changement de vue conserve les mesures et le temps.

Une porte ou fenêtre réglable change d’état au clic. Son ouverture partielle reste réglable dans l’inspecteur lorsqu’elle est autorisée. Sélectionne un foyer ou un ventilateur dans la coupe pour le régler dans l’inspecteur. Pour placer ou déplacer ces équipements, utilise le plan. Un ventilateur extérieur est projeté vers son ouvrant capté quand il est identifiable.

## Expliquer les flux

Dans **Calques**, active séparément les fumées, particules, flux frais, flux de fumées et gaz chauds, pressions, températures, débits, noms, ligne de coupe et plans neutres. Le tableau détaillé des volumes reste disponible. Les commandes générales **Fumées** et **Flux** agissent aussi sur le plan.

- Sur le plan, le vert identifie la ventilation naturelle et le bleu les flux mécaniques.
- Dans la coupe, les flèches bleues indiquent l’air frais. Les flèches orange identifient l’air enfumé ou chaud. Les traits mobiles suivent le temps de simulation. La taille, l’épaisseur et la vitesse dépendent du débit. Deux sens peuvent coexister.
- Au repos, les cages et les gaines gardent un fond blanc. Le gris apparaît sous le plafond, s’étend et fonce selon la concentration. En activant **Particules**, on voit aussi la fumée entrer dans l’étage supérieur lorsqu’un courant montant transporte des fumées. Cette représentation ne donne aucune hauteur de fumée mesurée.
- Le trait horizontal discontinu correspond à un niveau de pression neutre estimé. Plusieurs traits sont possibles. Le débit réel, sous l’influence du vent et des ventilateurs, peut être opposé au tirage thermique théorique.

## Exemple en salle

1. Dans **Conditions thermiques**, choisis **Effet hivernal**. Ouvre **Effet de cheminée** et masque **Valeurs numériques** pour demander le sens attendu. Cette option concerne le tableau de bord et les valeurs de la coupe graphique. L’inspecteur reste accessible.
2. Révèle les valeurs. Ferme la porte basse puis rouvre-la. Compare le débit entre étages avec les échanges par la seule fenêtre haute.
3. Charge **Tirage inversé** puis **Extraction mécanique**. Active le ventilateur dans l’inspecteur. Compare le sens théorique avec les flèches réelles.
4. Essaie les bâtiments à deux, quatre et huit niveaux. Pour conserver les mêmes conditions, relève les valeurs au même instant.
5. Utilise **Comparer l’effet de cheminée** pour rejouer le départ et les actions avec et sans gradient thermique. L’exercice reste en pause. Le journal de relecture est conservé en mémoire jusqu’à la réinitialisation ou au changement d’exercice.

Voir [le modèle physique et ses limites](effet-cheminee.md) et les captures du [plan](captures/v0.28.0/plan.png), de la [coupe](captures/v0.28.0/coupe.png) de la [montée de fumée après deux minutes](captures/v0.28.0/fumee.png) et de la [double vue](captures/v0.28.0/double.png).

## Les deux coupes du RAMA

Le scénario 10 du mode Expert s’ouvre en [double vue sur le foyer isolé](captures/v0.28.0/rama-depart.png). Seul le foyer vert est activé au départ. La coupe **Avant · RAMA** traverse le caisson sud avec le foyer ouvert bleu au RDC et le **Grand volume** au R+1. **Arrière · RAMA** traverse le caisson nord et le compartiment du foyer isolé vert au RDC et la galerie des escaliers au R+1. Les deux passent par le caisson supérieur. Les coupes conservent le décalage des conteneurs entre étages. Les accès extérieurs sont des repères graphiques à l’air libre. Le schéma automatique juxtapose les volumes pour les rendre tous visibles.

[Plan du RDC](captures/v0.28.0/rama-rdc.png) · [Grand volume au R+1](captures/v0.28.0/rama-r1.png) · [Coupe arrière](captures/v0.28.0/rama-arriere.png) · [Exercice avec les deux foyers activés](captures/v0.28.0/rama-double.png)

Dans la coupe avant, la zone du cadre bleu à droite du caisson sud ouvre la coupe arrière et sélectionne le caisson nord. Dans **Foyers du RAMA**, sélectionner le foyer vert affiche la coupe arrière. Le battant de sa porte s’ouvre dans le caisson nord. Le plan, la coupe et le bouton de l’inspecteur commandent la même porte. Sélectionner le foyer bleu ramène à la coupe avant.

Dans la coupe arrière du RAMA, le contour intérieur représente l’isolation. Le symbole du foyer se trouve au sol contre la paroi droite. La porte est dessinée à mi-hauteur et sa représentation est schématique.
