# ECASmoke, guide pour Claude Code

Simulateur pédagogique de ventilation et de fumées pour sapeurs-pompiers (canton de Vaud). Un seul fichier HTML, hors ligne, sans dépendance externe. Interface, documentation et messages de commit en français.

## Organisation

- `src/app.js` : React embarqué, moteur et interface. Les noms courts (`J1`, `Z1`, `$b`…) viennent d’une ancienne minification. Garder les noms existants et donner des noms clairs au code nouveau.
- `src/view3d.js` : vue 3D, affichage seul. Elle lit l’application par l’objet `spaceView` de `src/app.js`. `src/vendor/three.js` : three.js 0.180.0 embarqué, à régénérer selon `src/vendor/README.md`, jamais à la main.
- `src/car3d.js` : voiture des foyers de parking, générée par `scripts/blender/car.py` (Blender installé par `pip install bpy`), jamais modifiée à la main.
- `src/models3d.js` : modèles de tous les bâtiments (tailles dans `scripts/blender/meubles.json`), générés par `scripts/blender/models.py` (Blender, `pip install bpy`), jamais modifiés à la main. Sans modèle à moins de 15 % de la taille d’un meuble, la vue 3D garde le volume simple.
- La coupe (`VerticalSection`, `sectionGeometry`…) n’est plus affichée depuis la v0.39.0, sur décision de l’auteur. Son code reste dans `src/app.js`, et `sectionSmokeStyle` sert à la vue 3D.
- `src/residential-plans.js`, `src/styles.css`, `src/index.html` : plans des résidences, styles, page.
- `dist/` : résultat de la construction, ignoré par Git. `claude/` : un HTML par version publiée. Ne jamais modifier ces HTML à la main.
- Branche de travail : `claude-code`. `main` ne contient que les HTML rangés par version. Faire les demandes de fusion vers `claude-code`.

Repères dans `src/app.js` : classe `ji` (moteur, pas de 0,1 s, `snapshot()`), `$s` (réseau de débits), `Vb` (scénarios 02 à 05 d’origine), `$1` (composant du plan), `$b` (dessin du plan), `Z1` (mobilier et escaliers), `drawResidentialFurniture`, `wallRuns`, `drawPlanDimensions`, `View3D` (vue 3D), `viewDefaults` (réglages d’affichage).

## Commandes

```
python3 scripts/build.py              # construit dist/ECASMOKE-vX.Y.Z.html
node --test tests/*.test.cjs          # contrôles numériques, environ 90 s
node tests/section-browser.cjs        # et les autres *-browser.cjs, après la construction
```

Les tests `*-browser.cjs` demandent Playwright (1.63.0 en intégration continue) et `CHROMIUM_PATH`.

## À chaque version

1. Changer `version` dans `src/app.js`.
2. Mettre à jour le nom du fichier HTML dans les `tests/*-browser.cjs`, le README et `docs/Mode-emploi.md`.
3. Ajouter une entrée dans `docs/Historique-des-versions.md`.
4. Construire, lancer tous les tests, puis copier le HTML de `dist/` dans `claude/`.

## Règles du projet

- Un changement d’affichage ne modifie aucun résultat du moteur. Le vérifier en comparant les `snapshot()` avant et après, scénario par scénario.
- Un exercice enregistré avec une ancienne version doit se rouvrir avec sa géométrie.
- Couleurs d’état des ouvrants : rouge fermé, vert ouvert. Flux : vert naturel, bleu ventilateur.
- Ne jamais présenter une valeur illustrative comme un calcul. Usage : formation et débriefing, jamais l’intervention.
- Avancer une étape à la fois, avec validation de l’auteur avant la suivante.

## Évolution en cours : vue 3D et hauteur de fumée

1. **Plan 2D d’architecte et escalier du scénario 02** : fait en v0.37.0.
2. **Vue 3D** : faite en v0.38.0, dans tous les scénarios, sans hauteur chiffrée. Le nom et la surface d’une pièce s’affichent seulement quand elle est sélectionnée, sur le plan et en 3D.
3. **Calcul à deux couches, un local** : module séparé du moteur actuel, sans modifier ses résultats.
4. **Calcul, tout le bâtiment** : portes, couloir, cage, exutoire, stop-fumée, ventilateur.
5. **Affichage** : bande de hauteur, et « volume mélangé » avec visibilité dans les cages et les locaux balayés par un ventilateur.

Équations, essais réels, seuils d’acceptation et limites : `docs/evolution/hauteur-de-fumee.md`. Contrôler chaque constante dans sa source avant de la coder.

Points ouverts, à décider par l’auteur :

- La maquette dessine une couche continue dans la cage. Le rapport conseille un volume mélangé par étage.
- Les débits aux portes doivent-ils être recalculés avec deux couches ? Le rapport le recommande.
- Dans le moteur, les fenêtres de la cage du scénario 02 sont à hauteur des étages R+1 et R+2. Avec un escalier à demi-tour, elles seraient au-dessus des paliers intermédiaires, 1,50 m plus bas. Le tirage changerait.
- La surface de l’exutoire (1 m² dans le scénario 02) est à confirmer avec l’ECA.

La maquette se lance avec `python3 -m http.server` depuis `docs/evolution/maquette-3d/`. Ses hauteurs de fumée sont réglées à la main et elle charge three.js depuis Internet.
