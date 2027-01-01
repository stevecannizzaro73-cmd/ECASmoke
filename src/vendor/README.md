# three.js embarqué

`three.js` contient uniquement les parties de three.js 0.180.0 (licence MIT) utilisées par `src/view3d.js`. Il expose la variable globale `ECASmokeThree`. Ne pas le modifier à la main.

Pour le régénérer, dans un dossier temporaire :

```
npm install three@0.180.0 esbuild@0.28.2
npx esbuild three-entry.js --bundle --minify --format=iife --global-name=ECASmokeThree --target=es2022 --legal-comments=inline --charset=utf8 --outfile=three.js
```

`three-entry.js`, dans ce dossier, liste les éléments embarqués. Ajouter un nom à cette liste avant de l’utiliser dans la vue.
