# ECASmoke

Simulateur pédagogique de ventilation pour les sapeurs-pompiers. Les sources de la v0.20.3 ont été restaurées à partir du HTML autonome fourni par l’auteur. Les résultats sont destinés à la formation et au débriefing.

## Ouvrir l’application

Depuis la racine du dépôt, lance `python3 scripts/build.py` pour générer le HTML de la version courante et les deux documents dans `dist/`. La commande utilise uniquement la bibliothèque standard de Python 3. Le HTML peut être copié seul sur un autre ordinateur et ouvert hors ligne.

Le fichier [ECASMOKE-v0.20.3.html](ECASMOKE-v0.20.3.html) conserve l’export autonome utilisé pour restaurer les sources.

[Mode d’emploi](docs/Mode-emploi.md) · [Historique des versions](docs/Historique-des-versions.md)

## Modifier l’application

- `src/index.html` contient la page et les notices de licence.
- `src/styles.css` contient les styles et les polices embarquées.
- `src/residential-plans.js` contient les plans des deux résidences.
- `src/view3d.js` contient la vue 3D et `src/vendor/` la bibliothèque three.js embarquée.
- `src/app.js` contient le JavaScript récupéré et remis en forme, avec React embarqué. Les noms issus de la minification subsistent dans le code récupéré.

Après une modification, mets à jour la propriété `version` dans `src/app.js` et l’historique, puis relance la génération et copie le HTML dans le dossier `claude`. Vérifie dans le navigateur que le scénario s’affiche et que le bouton **Démarrer** fait avancer le temps simulé. Le dernier chiffre correspond à une correction, le chiffre du milieu à une évolution compatible et le premier à une évolution qui rompt la compatibilité. Les fichiers générés dans `dist/` sont ignorés par Git.

La commande `node --test tests/aspiration.test.cjs` vérifie la captation et les bilans de flux, en particulier dans les exercices d’aspiration des 26 situations.

L’export d’origine est conservé dans le premier commit du dépôt, avec ses notices de licence.

Les fichiers de scénario s’enregistrent depuis l’application avec **Enregistrer** et se rouvrent avec **Charger**. Garde tes scénarios de travail séparément du dépôt de code.

## v1.6.0

Dans les scénarios 04 et 05, les cloisons et les portes des caves sont en bois brun à claire-voie, sur le plan et en 3D. Une porte de cave fermée laisse passer l’air, la fumée et la chaleur, avec une section libre estimée à 10 %. Les exercices enregistrés avant gardent leurs portes et leurs résultats.

## v1.5.1

Le scénario 01 s’appelle « Appartement ».

## v1.5.0

Tous les bâtiments ont le rendu 3D réaliste essayé dans le scénario 02 : mobilier, portes, fenêtres et escaliers modélisés avec Blender, ajustés aux dimensions du plan. La RAMA garde son aspect. Les calculs ne changent pas.

## v1.4.0

Essai sur le scénario 02 : en 3D, le mobilier, les portes, les fenêtres, l’escalier et l’exutoire sont modélisés avec Blender, aux dimensions du plan. Les autres scénarios et les calculs ne changent pas. Pour régénérer les modèles : `pip install bpy==5.3.1` (Python 3.13), puis `python scripts/blender/models.py scripts/blender/scenario-02.json batiment.blend`.

## v1.3.0

Dans les parkings, un foyer placé est une voiture en feu, conventionnelle ou électrique au choix dans l’inspecteur. Elle est dessinée autour du symbole sur le plan. Depuis la v1.3.1, son modèle 3D est fait avec Blender.

## v1.2.0

Le foyer standard représente du mobilier rembourré : plus de suie, plus de CO, et extinction sous 16 % d’O₂. Les feux de parking, de véhicule et de la RAMA ne changent pas. Un ancien exercice garde ses réglages.

## v1.1.4

La rampe du scénario 03 est plus étroite et son virage passe sous la dalle. Ses flèches indiquent les deux sens.

## v1.1.2

Dans le scénario 03, la rampe est en face de la porte du garage, entre les deux sauts-de-loup, et tourne à 90°. La vitesse du temps se choisit entre ×1, ×5 et ×10. Le plan et la vue 3D peuvent s’afficher ensemble. Le bâtiment est le même en Standard et en Exercices, hauteurs sous plafond comprises.

## v1.1.1

Dans la RAMA, le calcul utilise la vraie géométrie du foyer isolé : plancher surélevé de 60 cm, porte de 1,40 m et volume d’environ 9 m³. Les étiquettes des pièces n’indiquent plus la hauteur sous plafond. Sur un téléphone, la vue 3D montre les grands bâtiments en entier.

## v1.1.0

Première version de la série 1. Elle réunit le plan d’architecte, la vue 3D et le catalogue renuméroté. Le scénario 02 s’appelle **Immeuble R+2 avec exutoire**. Les portes coupe-feu du scénario 06 sont ouvertes au départ et les rampes des parkings restent toujours ouvertes. Les situations de départ se choisissent en modes Exercices et Expert.

## v0.40.0

Les scénarios Standard sont numérotés de 01 à 06. Le parking sur un niveau est retiré et son local borgne rejoint le R-1 du parking sur trois niveaux. En 3D, le local sélectionné est entouré en rouge et un pompier tient le multigaz.

## v0.39.0

L’application garde deux vues, **Plan 2D** et **Vue 3D**. En 3D, un clic sur un étage de la vue **Immeuble** ouvre cet étage. Les cotes sont masquées au départ.

## v0.38.0

Le mode **Vue 3D** montre chaque scénario en maquette, par niveau ou pour l’immeuble entier. La fumée y est indicative, sans hauteur chiffrée. Le nom et la surface d’une pièce s’affichent quand on clique dessus. Le test `node tests/view3d-browser.cjs` vérifie la vue dans tous les scénarios.

## v0.37.0

Le plan 2D prend un style d’architecte, avec cotes. La cage du scénario 02 contient un escalier à demi-tour. La suite prévue (hauteur de fumée calculée) est décrite dans [CLAUDE.md](CLAUDE.md) et [docs/evolution](docs/evolution).

## v0.34.0

Le CO augmente quand l’oxygène manque, les flammes s’éteignent sous 12 % d’O₂ (16 % pour le foyer standard depuis la v1.2.0) et la jauge suit la visibilité dans le volume le plus enfumé. Les réglages s’annulent avec **Ctrl+Z** et se retrouvent après une fermeture accidentelle. **Rapport** prépare un débriefing à imprimer. Le test `node tests/workflow-browser.cjs` vérifie ces nouveautés et les petits écrans.

Le dossier [claude](claude) conserve le HTML de chaque version depuis la v0.32.3.

Le scénario **06 · Bâtiment sur parking · Rez, R-1, R-2** ajoute trois niveaux superposés dans un repère commun, avec deux portes coupe-feu et un exutoire par sous-sol. Le mode Standard démarre sans foyer. Les situations A et B du mode Exercices placent au R-2 un véhicule conventionnel ou un véhicule électrique en feu.

Un message propose d’enregistrer les réglages modifiés avant d’ouvrir un autre exercice. Le test `node tests/unsaved-browser.cjs` vérifie cette protection.

[Exercices · Flux et fumée](docs/captures/v0.32.2/exercice.png) propose les 11 situations avec foyer, avec une pause après cinq minutes de calcul simulé. Le curseur de la frise sous le plan se déplace vers un instant passé ou à venir. Le test `node tests/timeline-browser.cjs` vérifie ce déplacement. Le test Playwright `node tests/exercise-browser.cjs` vérifie ces départs, la navigation et la réinitialisation.

Le rendu des fumées reste continu à travers les sorties. Le test hors ligne `node tests/outlets-browser.cjs` vérifie les pixels du plan à deux échelles.

Le choix des niveaux se trouve au-dessus des outils. Dans le scénario 02, le foyer du R+1 se situe dans la cuisine B en situation A et sur le canapé du séjour A en B. L’exutoire au R+2 fonctionne en A et reste bloqué en B.

Le scénario 03 est un parking sur trois niveaux, avec un local borgne au R-1. Sa situation B démarre avec un feu dans ce local, sans ventilateur ni manches, porte de garage fermée. Les rampes ouvertes permettent des courants opposés entre les trois niveaux de parking.

Pour extraire la fumée, ouvre la porte avec **S**, place le ventilateur avec **V** puis prolonge la manche dehors avec **A**. Mets le ventilateur en marche dans l’inspecteur. **T** pose un stop-fumée autour de la manche. Les raccourcis acceptent les deux casses.

Le mode Standard ouvre chaque scénario, de 01 à 06, sans foyer et sans choix de situation. Les situations se choisissent en modes Exercices et Expert. La porte du palier vers la cage au RDC du scénario 02 reste ouverte au départ. En Exercices, le scénario 04 propose un feu en buanderie B et un feu sur la place P2. Les quatre scénarios masqués restent importables. Chaque ventilateur doit être mis en marche dans l’inspecteur, même si un exercice a été enregistré avec le ventilateur actif. Les tests couvrent les 18 situations affichées, RAMA compris, et les neuf situations masquées.

En mode Expert, le scénario **10 · RAMA · Caissons de formation** permet de comparer au RDC un foyer ouvert et un foyer isolé dont la porte donne sur le caisson nord. Dans la [situation A](docs/captures/v0.32.0/rama-depart.png), seul le foyer isolé est activé, porte fermée, avec deux palettes EURO de 25 kg. La [double vue avec les deux foyers activés](docs/captures/v0.32.0/rama-double.png) illustre un exercice complémentaire. Les cotes du plan, les dimensions estimées et les réglages de combustion sont détaillés dans le [mode d’emploi](docs/Mode-emploi.md).

[HTML autonome](claude/ECASMOKE-v1.6.0.html) · [Ancienne coupe verticale, retirée en v0.39.0](docs/vue-coupe-verticale.md) · [Effet de cheminée et validation numérique](docs/effet-cheminee.md)

GitHub lance ces tests à chaque envoi. Après la compilation, lance `node --test tests/*.test.cjs` pour les contrôles numériques et fonctionnels. Le test graphique séparé `node tests/plan-browser.cjs` requiert Playwright et Chromium sur la machine de test. La variable `CHROMIUM_PATH` permet de préciser son chemin. Il charge le HTML généré en mémoire dans un contexte hors ligne, compare les clics aux états des ouvrants exportés et régénère les captures. Le test `node tests/labels-browser.cjs` vérifie la typographie et le placement des étiquettes dans les 26 situations, à plusieurs tailles et niveaux de zoom, avec et sans fumée. L’application distribuée fonctionne sans ces outils.
