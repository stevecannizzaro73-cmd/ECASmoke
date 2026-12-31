# ECASmoke

Simulateur pédagogique de ventilation pour les sapeurs-pompiers. Les sources de la v0.20.3 ont été restaurées à partir du HTML autonome fourni par l’auteur. Les résultats sont destinés à la formation et au débriefing.

## Ouvrir l’application

Depuis la racine du dépôt, lance `python3 scripts/build.py` pour générer le HTML de la version courante et les deux documents dans `dist/`. La commande utilise uniquement la bibliothèque standard de Python 3. Le HTML peut être copié seul sur un autre ordinateur et ouvert hors ligne.

Le fichier [ECASMOKE-v0.20.3.html](ECASMOKE-v0.20.3.html) conserve l’export autonome utilisé pour restaurer les sources.

[Mode d’emploi](docs/Mode-emploi.md) · [Historique des versions](docs/Historique-des-versions.md)

## Version en ligne

`python3 scripts/build_web.py` génère aussi `dist/web/index.html`, à publier comme page web. L’application est la même. `src/web.js` y remplace les téléchargements directs et l’impression, bloqués dans une page hébergée sur claude.ai. Le rapport s’y enregistre en HTML, à ouvrir puis imprimer. Le test `node tests/web-browser.cjs` vérifie ces exports.

## Modifier l’application

- `src/index.html` contient la page et les notices de licence.
- `src/styles.css` contient les styles et les polices embarquées.
- `src/residential-plans.js` contient les plans des deux résidences.
- `src/app.js` contient le JavaScript récupéré et remis en forme, avec React embarqué. Les noms issus de la minification subsistent dans le code récupéré.

Après une modification, mets à jour la propriété `version` dans `src/app.js` et l’historique, puis relance la génération et copie le HTML dans le dossier `claude`. Vérifie dans le navigateur que le scénario s’affiche et que le bouton **Démarrer** fait avancer le temps simulé. Le dernier chiffre correspond à une correction, le chiffre du milieu à une évolution compatible et le premier à une évolution qui rompt la compatibilité. Les fichiers générés dans `dist/` sont ignorés par Git.

La commande `node --test tests/aspiration.test.cjs` vérifie la captation et les bilans de flux, en particulier dans les exercices d’aspiration des 24 situations.

L’export d’origine est conservé dans le premier commit du dépôt, avec ses notices de licence.

Les fichiers de scénario s’enregistrent depuis l’application avec **Enregistrer** et se rouvrent avec **Charger**. Garde tes scénarios de travail séparément du dépôt de code.

## v0.34.0

Le CO augmente quand l’oxygène manque, les flammes s’éteignent sous 12 % d’O₂ et la jauge suit la visibilité dans le volume le plus enfumé. Les réglages s’annulent avec **Ctrl+Z** et se retrouvent après une fermeture accidentelle. **Rapport** prépare un débriefing à imprimer. Le test `node tests/workflow-browser.cjs` vérifie ces nouveautés et les petits écrans.

Le dossier [claude](claude) conserve le HTML de chaque version depuis la v0.32.3.

Le scénario **07 · Bâtiment sur parking · Rez, S1, S2** ajoute trois niveaux superposés dans un repère commun, avec deux portes coupe-feu et un exutoire par sous-sol. Il démarre sans foyer.

Un message propose d’enregistrer les réglages modifiés avant d’ouvrir un autre exercice. Le test `node tests/unsaved-browser.cjs` vérifie cette protection.

[Exercices · Flux et fumée](docs/captures/v0.32.2/exercice.png) reprend les 10 situations avec foyer du mode Standard avec une pause après cinq minutes de calcul simulé. La frise sous le plan permet de reprendre depuis un instant passé. Le test Playwright `node tests/exercise-browser.cjs` vérifie ces départs, la navigation et la réinitialisation.

Le rendu des fumées reste continu à travers les sorties. Le test hors ligne `node tests/outlets-browser.cjs` vérifie les pixels du plan à deux échelles.

Le choix des niveaux se trouve au-dessus des outils. Dans le scénario 02, le foyer du R+1 se situe dans la cuisine B en situation B et sur le canapé du séjour A en C. L’exutoire au R+2 fonctionne en B et reste bloqué en C.

La situation C du scénario 03 démarre sans ventilateur ni manches, porte de garage fermée. Dans le scénario 04, les rampes ouvertes permettent des courants opposés entre les trois niveaux de parking.

Pour extraire la fumée, ouvre la porte avec **S**, place le ventilateur avec **V** puis prolonge la manche dehors avec **A**. Mets le ventilateur en marche dans l’inspecteur. **T** pose un stop-fumée autour de la manche. Les raccourcis acceptent les deux casses.

Le mode Standard propose 17 situations dans les scénarios 01 à 07. La situation A est sans foyer. La porte du palier vers la cage au RDC du scénario 02 reste ouverte au départ. Le scénario 05 propose aussi un feu en buanderie B et un feu sur la place P2. Les trois scénarios masqués restent importables. Chaque ventilateur doit être mis en marche dans l’inspecteur, même si un exercice a été enregistré avec le ventilateur actif. Les tests couvrent les 18 situations affichées, RAMA compris, et les six situations masquées.

En mode Expert, le scénario **10 · RAMA · Caissons de formation** permet de comparer au RDC un foyer ouvert et un foyer isolé dont la porte donne sur le caisson nord. Dans la [situation A](docs/captures/v0.32.0/rama-depart.png), seul le foyer isolé est activé, porte fermée, avec deux palettes EURO de 25 kg. La [double vue avec les deux foyers activés](docs/captures/v0.32.0/rama-double.png) illustre un exercice complémentaire. Les cotes du plan, les dimensions estimées et les réglages de combustion sont détaillés dans le [mode d’emploi](docs/Mode-emploi.md).

[HTML autonome](claude/ECASMOKE-v0.34.0.html) · [Coupe verticale et captures](docs/vue-coupe-verticale.md) · [Effet de cheminée et validation numérique](docs/effet-cheminee.md)

GitHub lance ces tests à chaque envoi. Après la compilation, lance `node --test tests/*.test.cjs` pour les contrôles numériques et fonctionnels. Le test graphique séparé `node tests/section-browser.cjs` requiert Playwright et Chromium sur la machine de test. La variable `CHROMIUM_PATH` permet de préciser son chemin. Il charge le HTML généré en mémoire dans un contexte hors ligne, compare les clics dans la coupe aux états des ouvrants exportés et régénère les captures. Le test `node tests/labels-browser.cjs` vérifie la typographie et le placement des étiquettes dans les 24 situations, à plusieurs tailles et niveaux de zoom, avec et sans fumée. L’application distribuée fonctionne sans ces outils.
