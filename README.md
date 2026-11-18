# ECASmoke

Simulateur pédagogique de ventilation pour les sapeurs-pompiers. Cette version reprend l’export autonome ECASMOKE v0.4.1. Les résultats de simulation sont des estimations pédagogiques. Ils ne doivent pas guider une intervention réelle.

## Ouvrir l’application

Depuis la racine du dépôt, lance `python3 scripts/build.py`, puis ouvre `dist/ECASmoke.html` dans un navigateur. La génération utilise uniquement la bibliothèque standard de Python 3. Le fichier obtenu contient tout le nécessaire pour fonctionner hors ligne et peut être copié seul sur un autre ordinateur.

## Modifier l’application

- `src/index.html` contient la page et les notices de licence.
- `src/styles.css` contient les styles et les polices embarquées.
- `src/app.js` contient le JavaScript récupéré et remis en forme, avec React embarqué. Les noms issus de la minification subsistent dans le code récupéré.

Après une modification, relance la génération et vérifie dans le navigateur que le scénario initial s’affiche et que le bouton **Démarrer** fait avancer le temps simulé. Le fichier généré dans `dist/` est ignoré par Git.

L’export d’origine est conservé dans le premier commit du dépôt, avec ses notices de licence.

Les fichiers de scénario s’enregistrent depuis l’application avec **Enregistrer** et se rouvrent avec **Charger**. Garde tes scénarios de travail séparément du dépôt de code.
