# ECASmoke · Mode d’emploi

## Ouvrir l’application

Ouvre `codex/ECASMOKE-v0.20.3.html` dans ton navigateur. Sur Mac, fais un clic droit sur le fichier dans le Finder et choisis **Ouvrir avec → Safari**. Le HTML contient tout le nécessaire pour fonctionner hors ligne.

## Préparer un exercice

Choisis le **Mode de simulation**, un **Scénario** et sa **Situation de départ**. Le catalogue comprend neuf scénarios Standard et deux scénarios Expert, pour 24 situations. Le mode Standard couvre les exercices de flux et de fumées. Le mode Expert présente les essais de flashover et de backdraft, avec leurs références et la chronologie illustrée de l’essai.

- Ouvre **Fiche pédagogique** dans l’inspecteur pour lire le descriptif, les conditions initiales, les objectifs et les points de vigilance de la situation.
- Lis la surface sur le plan. Sélectionne un local pour lire sa hauteur sous plafond et son volume dans l’inspecteur. La HSP est en lecture seule. Elle vaut 2,50 m aux niveaux de logements et 2,60 m aux niveaux de parking souterrain. Les autres locaux ont leurs cotes propres.
- Clique sur un ouvrant pour changer son état. Sélectionne-le dans la liste pour régler une ouverture partielle. Les portes, fenêtres et exutoires sont rouges quand ils sont fermés et verts quand ils sont ouverts. Les sauts-de-loup restent ouverts. Dans le scénario 08, l’inspecteur propose les réglages d’ouverture de la porte de garage.
- Clique sur **Vent** en haut à droite pour régler sa vitesse avec le curseur et sa direction sur la rose des vents. La direction indique vers où souffle le vent. La température extérieure se règle dans le même panneau.
- Choisis **+ Foyer** ou **+ Ventilateur**, puis clique sur le plan. Utilise **Sélection** pour déplacer l’équipement et régler ses paramètres dans l’inspecteur. Le bouton en forme de corbeille retire l’équipement sélectionné.

Le bouton **Coupe** ouvre la vue par niveaux. Chaque volume affiche son nom et sa concentration moyenne. Les colonnes suivent le plan de gauche à droite. Clique sur un volume pour afficher son niveau et le sélectionner dans l’inspecteur. Dans les résidences, les caves communicantes et leurs couloirs sont regroupés dans la coupe. Leur concentration est la masse totale de fumée divisée par le volume total de l’ensemble.

## Lancer et analyser la simulation

Clique sur **Démarrer**, puis utilise **Pause**, **Reprendre** et **Vitesse du temps**. Les flèches de flux sont vertes pour la ventilation naturelle et bleues pour les flux liés à un ventilateur. Le bouton **Flux** contrôle leur affichage. **Fumées** affiche ou replie la texture de fumée. **Grille** active le quadrillage du plan.

La puissance effective du foyer dépend de l’oxygène disponible et du combustible restant. Le réglage de puissance nominale sert de référence. La jauge en haut à gauche affiche la masse de fumée du bâtiment en grammes. Au départ, elle monte progressivement avec la combustion. Après l’arrêt, elle suit la fumée résiduelle et le repère de CO.

Ouvre **Chronologie des mesures** dans l’inspecteur pour suivre la puissance effective, la température, l’O₂, le CO et la fumée du volume sélectionné. La température est celle du volume en Standard et de la couche haute en Expert. Déplace le curseur pour relire les mesures. **Direct** ramène à l’instant simulé. Les traits pointillés marquent les changements d’ouverture et d’état des équipements.

### Multigaz

Choisis **Multigaz**, puis clique dans un volume. Tu peux aussi déposer l’outil sur le plan. Les mesures s’affichent sous la jauge d’efficience. Sélectionne le détecteur pour régler ses alarmes A1 et A2. Le CO est affiché en ppm et l’O₂ en % vol. Les voies H₂S et Ex affichent un tiret. Le bilan CO reprend les mesures du détecteur et le temps d’atteinte du repère pédagogique.

### Manches à air

Sélectionne un ventilateur et clique sur **Raccorder une manche**. Clique sur le plan pour placer sa sortie. Tu peux ajouter plusieurs manches successives, y compris en changeant de niveau. Le modèle suppose une perte de charge nulle pour les manches.

## Sauvegarder et comparer

- **Mémoriser le départ** conserve les réglages de l’exercice. **Restaurer le départ** les recharge et remet le temps et les fumées à zéro.
- **Enregistrer** sauvegarde la configuration au format JSON. **Charger** ouvre ce fichier.
- **Exporter les mesures** écrit les résultats numériques de l’exercice. Pour comparer deux essais, relève les mesures au même temps simulé avec un seul réglage modifié.

Les valeurs simulées servent à la formation et au débriefing. Pour connaître les hypothèses du moteur, ouvre **Aide → Modèle physique**. Une décision de réintégration réelle repose sur les contrôles effectués sur place.
