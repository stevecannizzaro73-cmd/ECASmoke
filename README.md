# ECASmoke

Simulateur pédagogique de ventilation pour les sapeurs-pompiers. Les sources de la v0.20.3 ont été restaurées à partir du HTML autonome fourni par l’auteur. Les résultats sont destinés à la formation et au débriefing.

## Ouvrir l’application

Ouvre [la version 0.34.0](claude/ECASMOKE-v0.34.0.html) dans un navigateur. Le fichier peut être copié seul sur un autre ordinateur et ouvert hors ligne.

Les versions sont rangées dans deux dossiers :

- `claude/` contient la v0.34.0 et les versions suivantes.
- `codex/` contient les versions antérieures à la v0.34.0.

Les sources de cette branche sont celles de la v0.20.3. Depuis la racine du dépôt, lance `python3 scripts/build.py` pour générer le HTML versionné et les deux documents dans `dist/`. La commande utilise uniquement la bibliothèque standard de Python 3.

Pour vérifier la restauration, lance `cmp dist/ECASMOKE-v0.20.3.html codex/ECASMOKE-v0.20.3.html` après la génération. Le fichier généré correspond à l’export fourni à l’octet près.

[Mode d’emploi](docs/Mode-emploi.md) · [Historique des versions](docs/Historique-des-versions.md)

## Modifier l’application

- `src/index.html` contient la page et les notices de licence.
- `src/styles.css` contient les styles et les polices embarquées.
- `src/residential-plans.js` contient les plans des deux résidences.
- `src/app.js` contient le JavaScript récupéré et remis en forme, avec React embarqué. Les noms issus de la minification subsistent dans le code récupéré.

Après une modification, mets à jour la propriété `version` dans `src/app.js` et l’historique, puis relance la génération. Vérifie dans le navigateur que le scénario s’affiche et que le bouton **Démarrer** fait avancer le temps simulé. Le dernier chiffre correspond à une correction, le chiffre du milieu à une évolution compatible et le premier à une évolution qui rompt la compatibilité. Les fichiers générés dans `dist/` sont ignorés par Git.

L’export d’origine est conservé dans le premier commit du dépôt, avec ses notices de licence.

Les fichiers de scénario s’enregistrent depuis l’application avec **Enregistrer** et se rouvrent avec **Charger**. Garde tes scénarios de travail séparément du dépôt de code.
