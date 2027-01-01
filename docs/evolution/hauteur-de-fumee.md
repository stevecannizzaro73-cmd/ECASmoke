# Calculer la fumée, afficher une bande

**Recommandation : ajoutez à chaque local d'ECASMOKE une couche chaude (un volume et une masse), calculée avec les équations de CFAST, le modèle à deux zones du NIST, et gardez votre pas de 0,1 s.** La hauteur affichée devient `hauteur du local − volume de fumée chaude / surface`. Ce calcul convient aux chambres, séjours et couloirs, tant que fumée et air restent séparés. Il ne convient ni à une cage d'escalier, ni à un local balayé par un ventilateur, ni après l'embrasement généralisé : affichez alors « volume mélangé » et une visibilité, sans hauteur. Même CFAST se trompe couramment de plusieurs dizaines de centimètres ; l'interface doit donc être une bande floue. Des essais réels publics permettent de valider les locaux et le passage d'un étage à l'autre. Aucun essai trouvé ne valide la hauteur de fumée dans une cage avec exutoire ouvert. **Le résultat sert à la formation, jamais à une décision opérationnelle.**

Statut des informations : **[S]** lu dans une source ; **[C]** calcul ou déduction de cette recherche, pas une mesure ; **[P]** choix de conception proposé, à valider par vous. Je n'ai pas examiné le code d'ECASMOKE.

## Cinq décisions à prendre avant de coder

1. **Recalculer les débits aux portes avec deux couches.** Recommandé. Ajouter une couche au-dessus des débits moyens actuels serait plus rapide, mais moins fiable portes ouvertes.
2. **Renoncer à l'interface dans la cage d'escalier.** Recommandé. La maquette actuelle y dessine une couche continue, ce qui contredit le conseil de CFAST (voir plus bas).
3. **Écrire un petit noyau de calcul à vous**, et utiliser CFAST comme référence plutôt que d'intégrer un code existant.
4. **Fixer les seuils de validation maintenant**, avant de voir les résultats.
5. **Prendre 0,5 m² comme exutoire de cage par défaut**, avec 1 m² en option.

## Sept relations suffisent pour le calcul

Unités : kW, kg, m, s, K, Pa. Dans le code, utilisez le point décimal. Indices : `u` couche chaude, `l` couche basse.

**1. Hauteur de l'interface [S].** `z = H − Vu / A`, pour un plafond plat ([BRANZ SR195](https://d39d3mj7qio96p.cloudfront.net/media/documents/SR195_Smoke_filling_in_large_spaces_using_BRANZFIRE.pdf)). C'est une limite moyenne, pas le point le plus bas où l'on voit de la fumée.

**2. Air entraîné par le panache [S].** C'est le moteur du remplissage ([NISTIR 5516](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir5516.pdf), [CFAST, manuel technique](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1889v1.pdf)). `h` est la distance entre la base du feu et l'interface, `D` le diamètre du foyer, `Qc` la part convective (environ 0,65 à 0,7 de la puissance `Q`).

```
z0 = -1.02*D + 0.083*Q^0.4          // origine virtuelle, m
L  = -1.02*D + 0.235*Q^0.4          // hauteur de flamme, m
f(h) = 0.071*Qc^(1/3)*(h-z0)^(5/3) + 0.0018*Qc    // kg/s
mp = f(h) si h > L ; sinon f(L)*h/L ; 0 si h <= 0
mp <= Qc / (1.012*(Tu-Tl))          // plafond CFAST, si Tu > Tl
```

La règle sous la pointe de flamme est indispensable : dans un local de 2,5 m, un feu de 1 MW a une flamme d'environ 2,1 m [C]. La formule de Zukoski, courante pour les grands volumes, donnerait à 1 m de hauteur environ 2,5 fois moins d'air entraîné [C].

**3. Bilan de la couche chaude [C].** Cette forme découle des équations de CFAST en négligeant la variation rapide de pression. `Qnet` est `Qc` moins les pertes vers les parois. Un débit massique `m` à la température `T` occupe `m*T/353` m³/s.

```
dVu/dt = mp*Tl/353 + Qnet/354.6 + volumes entrants - volumes sortants   // m³/s
dmu/dt = mp + masses entrantes - masses sortantes                       // kg/s
Tu = 353*Vu/mu
```

Suies, CO et oxygène suivent les mêmes débits. La couche basse est le reste du local. Plafonnez aussi la puissance du feu selon l'oxygène entraîné, à raison de 13,1 MJ par kg d'oxygène ([CFAST, éq. 3.13 et 3.14](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1889v1.pdf)).

**4. Pression [C].** À chaque pas, cherchez les pressions qui équilibrent chaque local : `Qnet/354.6 + volumes entrants − volumes sortants = 0`. Gardez toujours une petite fuite, sinon un local fermé n'a pas de solution.

**5. Portes et fenêtres [S].** Découpez l'ouverture au seuil, au linteau, aux deux interfaces et au plan neutre. Pour chaque tranche, CFAST calcule le débit à partir des écarts de pression en haut (`a`) et en bas (`b`) de la tranche, en valeur absolue ([manuel technique, éq. 4.1 à 4.3](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1889v1.pdf)) :

`m = (2/3) × 0,7 × √(2ρ) × largeur × hauteur × (a + √(ab) + b) / (√a + √b)` (kg/s ; débit nul si a = b = 0)

`ρ` est la masse volumique du gaz côté amont. La fumée sort seulement si l'interface est sous le linteau : le débordement apparaît tout seul.

**6. Exutoire [S].** `V = 0,68 × surface × √(2ΔP/ρ)` (m³/s). Sous une couche mince, l'exutoire aspire aussi de l'air frais ; CFAST donne une correction (éq. 4.13 et 4.14). À 3 m³/s sous une couche très chaude, la part de fumée aspirée passe d'environ 80 % pour 1 m de couche à presque rien pour 0,5 m [C].

**7. Visibilité [S].** `K = 8700 × concentration de suies` (kg/m³), puis `visibilité = 3/K` pour un objet réfléchissant et `8/K` pour un panneau lumineux ([CFAST, éq. 6.10](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1889v1.pdf), [BRANZ SR364](https://d39d3mj7qio96p.cloudfront.net/media/documents/SR364_B-RISK_2016_user_guide_and_technical_manual.pdf)). La hauteur vient du volume, l'opacité vient des suies : gardez deux indications séparées.

**Le pas de 0,1 s tient [C].** Comparé à 0,01 s sur un local avec une ouverture, l'écart de temps de remplissage reste inférieur à 0,3 s. Divisez le pas quand le volume chaud varie de plus de 5 % du local en une fois. Le réseau de plusieurs locaux n'a pas été testé.

## Le modèle à deux couches échoue dans quatre cas

**Cage d'escalier.** CFAST propose un volume unique bien mélangé pour les gaines, les cages complexes et les locaux éloignés du feu ([guide utilisateur, § 4.3](https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1889v2.pdf)). Remplacez la couche continue de la maquette par un voile uniforme. Un volume mélangé par étage garde visible la montée de la fumée, mais c'est un choix de conception [P], pas une règle de CFAST. Une nuance : dans ses propres fichiers pour deux bâtiments d'essai à deux niveaux, le NIST n'active pas cette option ([DelCo](https://github.com/firemodels/cfast/blob/master/Validation/DelCo_Trainers/Test_22.in), [ATF](https://github.com/firemodels/cfast/blob/master/Validation/ATF_Corridors/ATF_Corridors_240_kW.in)). Le conseil pèse surtout pour une cage haute ou complexe. Si la cage a une fenêtre, saisissez-la comme ouvrant à son étage.

**Ventilateur.** Lors des essais du NIST dans un bâtiment d'exercice, le bas des locaux s'est réchauffé, surtout à cause du brassage ([NISTIR 7342](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7342.pdf)). Aucune source trouvée ne donne le seuil à partir duquel la couche disparaît.

**Embrasement généralisé.** Le modèle OZone abandonne les deux zones notamment dès que la couche chaude atteint 500 °C ou que l'interface descend sous 20 % de la hauteur ([Cadorin et Franssen](https://orbi.uliege.be/bitstream/2268/29650/1/2003%20OZone%20V2.%20Part%201.%20pre-%20and%20post-flashover%20compartment%20fire%20model%20-%20FSJ.pdf)). Pour 2,5 m, cela fait 0,5 m.

**Petits locaux.** Dans 4 m² avec 3 MW, la couche tombe à 1 m en 0,6 s [C].

### Quand afficher « volume mélangé »

Remplacez la hauteur par « volume mélangé – visibilité X m » dans chacun de ces cas :

- cage d'escalier ou gaine : toujours ;
- couche chaude à 500 °C ou plus, ou interface à 20 % de la hauteur ou moins ;
- local balayé par un ventilateur [P] ;
- écart de température entre couches inférieur à 3 K [P].

Entre 3 et 10 K d'écart, gardez la bande mais signalez « interface peu fiable » [P]. Ne revenez à deux couches qu'après un délai, pour éviter le clignotement [P].

## La ventilation compte surtout par l'entrée d'air basse

| Situation | Effet | Nature |
|---|---|---|
| Entrée d'air = 1/10 de l'exutoire | environ 11 % du débit maximal | [C], couche 50 K plus chaude que l'air |
| Entrée = 1/2 | environ 47 % | [C] |
| Entrée = exutoire | environ 73 % | [C] |
| Entrée = 2 × l'exutoire | environ 91 % | [C] |
| Exutoire 0,5 m², porte basse de 1,8 m² ouverte | 1,7 kg/s pour 10 m de gaz à +50 K | [C], sans vent |
| VPP, local meublé : pic de puissance | 14 MW, contre environ 12 MW en naturel | mesuré, [NISTIR 7213](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7213.pdf) |
| VPP, même essai : local dégagé | 645 s, contre 765 s | mesuré, même source |
| Attaque en VPP : rapport sortie/entrée | 2:1 nettement plus efficace que 1:1 | essais, [UL FSRI](https://technicalpanels.fsri.org/docs/Positive_Pressure_Ventilation_FD_Summary_Report_Website.pdf) |
| Pression d'un local embrasé et ventilé, partie haute | 9 à 11 Pa | mesuré, même source |

**Ouvrants.** Une fenêtre évacue la fumée seulement par sa partie située au-dessus de l'interface. Seule, elle ne peut pas relever la couche au-dessus de son linteau [C].

**Exutoire.** Ouvert sans entrée d'air basse, il ne change presque rien [C]. En Suisse, une FAQ de l'AEAI évoque 0,50 m² de section géométrique libre pour une cage (le chiffre figure dans la question, la réponse ne le conteste pas), comme sortie d'une extraction par ventilateur des sapeurs-pompiers ([FAQ 21-008](https://services.vkg.ch/rest/public/georg/bs/publikation/documents/BSPUB-1394520214-637.pdf/content)). Les nouvelles prescriptions étaient annoncées pour l'automne 2027 ([Save AG, janvier 2026](https://news.save.ch/en/?p=24920)). Je n'ai pas lu la directive complète, et le site de l'ECA Vaud était fermé : faites confirmer cette valeur par l'ECA.

**Ventilateur.** Je propose trois règles pédagogiques [P] :

- Sortie fermée ou plus petite que l'entrée : la fumée se mélange et gagne les locaux ouverts voisins.
- Rapport de 2 ou plus : les deux couches fusionnent en 30 à 60 s, puis la fumée se dilue selon `C = C0 × exp(−débit × temps / volume)`.
- Feu non maîtrisé : l'apport d'air augmente la puissance. Dans l'essai meublé du NIST, le pic est venu environ 40 s après l'ouverture. Ce délai ne vaut que pour ce local.

**Stop-fumée.** Remplacez le linteau (environ 2 m) par le bord inférieur du rideau (environ 1 m), et gardez 2 à 5 % de fuite [P]. Avec une interface à 0,5 m, le débordement tomberait à environ 19 % [C]. Les données trouvées viennent surtout de l'[inventeur du dispositif](https://fireengineering.com/?p=233230) ; je n'ai pas trouvé de mesure indépendante de cette réduction.

## Les essais réels montrent une couche sous 1 m en 60 s

| Essai | Configuration | Hauteurs mesurées | Usage |
|---|---|---|---|
| [Steckler](https://github.com/firemodels/exp/tree/master/Steckler_Compartment) | 1 local, 1 ouverture, 32 à 158 kW | fichiers CSV | porte seule |
| [NBS 100A](https://github.com/firemodels/exp/tree/master/NBS_Multi-Room) | local et couloir, 110 kW | à 300 s : 1,01 m (local), 1,36 m (couloir) | passage au couloir |
| [ATF](https://github.com/firemodels/exp/tree/master/ATF_Corridors) | 2 couloirs reliés par un escalier, 50 à 500 kW | 242 kW, à 300 s : 1,30 m en bas, 0,60 m en haut | transfert par l'escalier |
| [DelCo 22 à 25](https://github.com/firemodels/exp/tree/master/DelCo_Trainers) | 2 niveaux, cage fermée, 1,24 à 1,29 MW | à 60 s, niveau du feu : 0,61 à 0,91 m ; à 120 s, étage : 0,79 à 1,07 m | cas le plus proche |
| [La Châtaigneraie](https://iopscience.iop.org/article/10.1088/1742-6596/1107/4/042027/pdf) | immeuble réel, 0,8 à 0,9 MW | régime établi : environ 1 m (local du feu), 0,4 à 0,75 m aux 2e et 3e | plausibilité seulement |

J'ai relu directement les fichiers NBS 100A, ATF 242 kW et DelCo. Les deux autres lignes viennent des notes de recherche. Les hauteurs sont déduites de thermocouples, pas observées à l'œil.

Ces essais portent trois leçons. D'abord, **l'étage supérieur peut être plus enfumé que le niveau du feu** : 0,60 m contre 1,30 m dans l'essai ATF. Ensuite, **sous l'interface, l'air n'est pas sûr** : dans DelCo 25, la couche basse atteignait environ 195 °C à 120 s, avec une interface à 0,81 m. Enfin, un simulateur qui laisserait l'étage clair plusieurs minutes, porte de cage ouverte et feu de cette puissance, contredirait DelCo.

Pour rejouer DelCo, imposez la puissance du brûleur, qui monte en 5 s, et non votre courbe de feu de cuisine. Reprenez aussi la température initiale : ces bâtiments étaient déjà à 35–64 °C environ au départ.

## Ce que l'écran doit montrer

CFAST a un écart-type de 19 % sur l'**épaisseur** de couche dans les locaux ouverts, et la sous-estime d'environ 8 % en moyenne. En local fermé, il la surestime de 42 %, avec 27 % d'écart-type ([statistiques du NIST](https://github.com/firemodels/cfast/blob/master/Manuals/CFAST_Validation_Guide/SCRIPT_FIGURES/Scatterplots/validation_scatterplot_output_baseline.csv)). Si le modèle calcule une interface à 1,0 m dans un local ouvert de 2,5 m, la valeur réelle se situe donc plausiblement entre 0,25 et 1,5 m [C].

Affichage proposé [P] :

- **Une bande floue** de ± 20 % de l'épaisseur, avec au moins ± 0,25 m. Ce n'est qu'environ un écart-type : la réalité en sortira régulièrement.
- **Un texte arrondi** : « fumée vers 1 m (0,7 à 1,3 m) », jamais « 1,04 m ».
- **Deux repères fixes** : hauteur des yeux debout et position accroupie.
- **Une couche basse teintée** selon sa propre visibilité, pour qu'elle ne paraisse pas propre à tort.
- **Une mention permanente** : « Modèle de formation – ne pas utiliser en intervention ».

## Reprendre CFAST, surveiller egress

**CFAST** est la meilleure base : plusieurs locaux, code public, encore maintenu. La [licence du NIST](https://github.com/firemodels/cfast/blob/master/LICENSE.md) autorise la réutilisation et les versions modifiées, à condition de garder l'avis, de signaler les modifications et de citer le NIST. De [**Smokeview**](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1017-1.pdf), son outil d'affichage, reprenez l'interface par local et les flux colorés aux portes.

[**egress**](https://github.com/tsang326/egress) est un portage de CFAST en TypeScript qui tourne dans le navigateur, sous licence MIT. Son [rapport de validation](https://raw.githubusercontent.com/tsang326/egress/release/kiroween-2026/validation/REPORT.md) annonce 15 cas sur 21 dans ses tolérances, par rapport à CFAST et non à des feux réels. Les essais DelCo à deux niveaux n'y figurent pas, et un cas a dépassé la limite de calcul de 600 s. Le projet est récent, sans revue indépendante connue. Servez-vous-en pour comparer, pas comme moteur.

Pour **XVR et FLAIM**, aucune page consultée ne dit comment la fumée est produite : n'en faites pas une référence physique.

## Avancer en six étapes, chacune avec un verrou

1. **Un local fermé avec fuite**, dans un module séparé. Verrou : tests de niveau A.
2. **Une porte vers l'extérieur.** Verrou : Steckler.
3. **Le réseau de locaux et le couloir**, avec un retard du front de fumée, sinon elle apparaît aussitôt au bout du couloir. Ordre de grandeur : 0,9 m/s pour 0,5 m de fumée à +100 K [C]. Verrou : NBS 100A, puis comparaison avec CFAST.
4. **La cage en volumes mélangés par étage, l'exutoire et le stop-fumée.** Verrou : ATF et DelCo.
5. **Le passage en volume mélangé et le ventilateur.** Verrou : cohérence avec les tendances du NIST et d'UL FSRI.
6. **L'affichage en bande**, puis un essai avec des formateurs. Aucune étude trouvée ne compare les façons de montrer une couche de fumée à des sapeurs-pompiers.

### Bandes d'acceptation proposées

Ces seuils sont les miens [P] ; aucune norme ne les fixe.

- **A. Conservation et calcul à la main.** Erreur de masse inférieure à 1 %. Pour 20 m² × 2,5 m et 300 kW constants, la couche atteint 1,5 m en 8 à 13 s et 1,0 m en 16 à 27 s, selon la formule de Yamana-Tanaka ([chapitre de référence](https://community.ptc.com/sejnu66972/attachments/sejnu66972/PTCMathcad/76134/1/Conservation%20equations%20and%20smoke%20filling.pdf)). Le calcul à deux couches donne 10,7 s et 19,3 s [C] ; je l'ai refait avec un second programme, même résultat.
- **B. Comparaison avec CFAST.** Mêmes données d'entrée : interface à ± 0,2 m près.
- **C. Essais réels, locaux ouverts.** Rapport moyen entre épaisseur calculée et mesurée de 0,8 à 1,2, et 90 % des points à ± 40 %. Ce serait proche de la performance de CFAST. Analysez les locaux fermés à part.
- **D. Cage d'escalier.** Pas de critère de hauteur. Comparez l'arrivée de la fumée et l'échauffement de l'étage, à ± 35 % en moyenne.

Écartez les points où l'écart entre couches est inférieur à 10 °C : la hauteur mesurée n'y a plus de sens. N'exigez pas mieux que ces bandes. Sur un même profil de l'essai NBS, changer le seuil de lecture de 10 à 30 % déplace l'interface d'environ 0,4 m [C].

Si le niveau C échoue, gardez la hauteur « indicative » et n'affichez aucun chiffre.

## Ce qui reste à vérifier

- **Normes payantes non lues :** NFPA 92, ISO 16734, 16735 et 16737, EN 12101. Les formules viennent de documents qui les citent ou de manuels ouverts.
- **Manuels lus par extraction automatique**, pas page par page. Contrôlez chaque constante dans le document source avant de la figer dans le code.
- **Données absentes :** aucun essai trouvé ne réunit trois étages, une cage fermée, un exutoire et des hauteurs de fumée publiées. C'est pourtant votre scénario. Un essai fumigène en caserne aiderait à vérifier les cheminements, mais pas les hauteurs, car cette fumée est peu chaude.

**Prochain pas :** confirmez les décisions 1 et 2. Elles conditionnent le code et la maquette de la cage.
