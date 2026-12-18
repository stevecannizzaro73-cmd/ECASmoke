# Effet de cheminée dans ECASmoke v0.32.0

ECASmoke sert à expliquer des tendances en formation. Les valeurs ne constituent ni une expertise d’ingénierie incendie, ni une validation réglementaire, ni une aide à la décision en intervention.

## Principe

Une colonne d’air intérieur chaud est moins dense que la colonne extérieure. Sa pression décroît moins vite avec l’altitude. Si une circulation est possible, de l’air peut entrer en bas et ressortir en haut. Le sens peut s’inverser en été. Un écart de température seul ne crée aucun passage à travers une paroi étanche.

ECASmoke résout un réseau de volumes reliés par les ouvrants du scénario. Le plan et la coupe lisent le même état instantané. Les positions à l’écran ne créent aucun débit.

## Pression et température

La température moyenne de chaque local, y compris celle des cages, évolue avec les foyers, les transferts et les pertes thermiques. Le moteur impose une température initiale intérieure uniforme de 20 °C et un extérieur de 15 °C dans les nouveaux scénarios du catalogue. Les réglages couvrent de 0 à 40 °C à l’intérieur et de −20 à 45 °C dehors. Les exercices de référence et les fichiers importés conservent leurs paramètres explicites.

La masse volumique de l’air sec est évaluée à pression atmosphérique constante.

```text
T [K] = température [°C] + 273,15
ρ [kg/m³] = 101325 / (287,05 × T)
g = 9,81 m/s²
dP/dz = −ρg
pᵢ(z) = pᵢ,ref + g (ρext − ρᵢ) (z − zᵢ,ref)
```

La pression relative est définie par rapport à l’extérieur à la même altitude. La référence de chaque local est à mi-hauteur, à partir de son altitude de sol. En l’absence d’altitude, le moteur prend 3 m par niveau. La hauteur libre détermine le volume et reste distincte de cet espacement.

Chaque différence de pression est évaluée au centre de la tranche considérée, en tenant compte du seuil et de la hauteur de l’ouvrant. Une liaison verticale concentrée est évaluée à mi-distance des deux centres des locaux. Les exutoires sont au plafond et les sauts-de-loup utilisent leur dénivelé renseigné ou le plafond. Une manche est une liaison idéale sans frottement propre.

## Débits

La différence de pression totale A vers B inclut les pressions relatives locales, la pression du vent sur la façade et la contribution du ventilateur capté. Pour le vent, la pression vaut ½ ρext V² Cp. Le coefficient simplifié dépend du carré du cosinus d’incidence, multiplié par 0,6 au vent ou −0,3 sous le vent. Le ventilateur suit la courbe quadratique existante, avec une résistance équivalente |pression à débit nul| / débit libre².

```text
Aeff [m²] = (largeur × hauteur × fraction ouverte × porosité + fuite) × (1 − réduction)
Q [m³/s] = Cd Aeff signe(Δp) √(2 |Δp| / ρamont)
ṁ [kg/s] = ρamont Q
Q [m³/h] = 3600 Q [m³/s]
```

Cette forme simple vaut pour un orifice sans perte supplémentaire. Le facteur de perte spécifique d’un ouvrant multiplie sa résistance. Cd vaut 0,62 par défaut, réglable de 0,10 à 1. Ces coefficients sont pédagogiques. Le signe positif suit le sens A vers B. Pour les liaisons interétages du catalogue, A est le niveau inférieur.

À partir de 0,60 m de hauteur, un ouvrant en paroi avec deux gradients différents est divisé en huit bandes horizontales. Deux courants opposés sont alors possibles. Le modèle n’ajoute plus d’échange thermique forfaitaire. Les surfaces nulles sont écartées. Une fuite résiduelle seule est concentrée à mi-hauteur. Les gaines restent des liaisons ponctuelles.

### Courants opposés dans les cages d’escalier et les rampes du scénario 04

Les deux rampes du parking à trois niveaux utilisent la même approximation que les escaliers ouverts. Le modèle utilise la section de passage définie pour chaque rampe. Il ne résout ni son inclinaison ni la distribution locale des fumées. Le coefficient d’échange n’a pas été calibré pour ces rampes.

Lorsque l’air du volume inférieur est moins dense que celui du dessus et que le tirage est activé, la trémie ouverte est représentée par deux passages de demi-surface, au même niveau. Le réseau résout les deux passages ensemble, avec des écarts de pression opposés autour de la pression commune. La correction de pression de chaque branche a pour amplitude

```text
δp = 2 (0,10 / 0,62)² g max(ρhaut − ρbas, 0) √Aeff
```

Le facteur 0,10 est une hypothèse pédagogique non calibrée. Pour Cd = 0,62 sans perte supplémentaire et à différence de pression commune nulle, chaque passage suit l’échelle 0,10 Aeff √(g Δρ √Aeff / ρamont). La pression commune est ajustée par le bilan massique. Un tirage traversant suffisant peut imposer le même sens aux deux passages. Une liaison sans surface de passage reste étanche. Pour une stratification stable ou à températures égales, la correction est nulle.

Les transferts de particules, de chaleur, de CO et d’oxygène utilisent chacun des courants. Le débit massique net peut donc être nul alors que de la fumée atteint les étages. Le tableau de bord indique les deux valeurs lorsque les deux sens dépassent le seuil d’affichage.

## Résolution et conservation

Le solveur de Newton amorti ajuste les pressions de référence pour annuler la somme algébrique des débits massiques de chaque local. Le débit de calcul est exprimé en kg/s divisés par 1,2 kg/m³. Les débits volumiques réellement affichés utilisent la densité amont de chaque courant. À températures différentes, conservation de masse et égalité des volumes entrants et sortants ne sont donc pas équivalentes.

Pour limiter la pente autour de zéro, le terme signé en racine est remplacé par Δp / (Δp² + ε²)¼ avec ε = 0,0001 Pa. Chaque composante sans extérieur reçoit une référence de pression arbitraire et aucun plan neutre extérieur. Le pas est de 0,1 s, avec sous-pas si la fraction de renouvellement dépasse 40 %. Le solveur vise un résidu inférieur à 10⁻⁸ en débit de référence. Après au plus 45 itérations, un résidu supérieur ou égal à 10⁻⁶ suspend les débits du pas et signale la non-convergence. La comparaison s’interrompt en cas d’échec.

La capacité thermique et le transport des traceurs conservent la densité de référence de 1,2 kg/m³ du modèle existant. L’énergie est relative à l’extérieur. Modifier la température extérieure conserve celle des locaux à cet instant. Les pertes vers l’extérieur suivent une décroissance exponentielle de constante 180 s. La production de fumée, de CO et la consommation d’oxygène conservent leurs lois d’exercice. Le CO est un traceur distinct des particules.

Désactiver l’effet de cheminée retire le gradient hydrostatique différentiel. Les températures, les densités dans la loi d’orifice, le vent et les ventilateurs restent actifs.

## Lire les indicateurs

- La hauteur affichée va du sol le plus bas au plafond le plus haut. Les températures de colonne et les moyennes d’étage sont pondérées par les volumes.
- La pression théorique est le potentiel g (ρext − ρmoyenne) H calculé sur la colonne verticale connectée, avec la densité à sa température moyenne. Cette estimation est indépendante de la commande d’activation. Elle ne s’ajoute jamais au réseau.
- Le sens réel dépend des débits des liaisons ouvertes. Des sens opposés dans une même colonne donnent « Flux mixtes ». Les flèches masquent les courants inférieurs ou égaux à 0,005 m³/s.
- Le plan neutre est une estimation de l’altitude où la pression relative s’annule. Les racines locales sont retenues dans chaque volume relié à l’extérieur. À défaut de racine locale entre deux centres reliés de signes opposés, le moteur interpole cette altitude. Les pertes aux liaisons peuvent produire plusieurs passages par zéro dans une cage. L’altitude est rapportée au RDC. Sans point identifiable, le tableau affiche un tiret.
- La comparaison utilise les mêmes conditions de départ et rejoue les changements au même pas. Une pression d’étage est une moyenne des pressions relatives aux centres et peut masquer deux signes opposés. Les temps indiquent le premier retour du CO sous 20 ppm partout après dépassement et le premier retour au vert après émission, sans chauffe, avec au plus 1 g de fumée et CO sous 20 ppm dans tous les volumes. Ces repères pédagogiques n’autorisent aucune réintégration réelle.

## Vérifications

Les valeurs suivantes sont les débits verticaux initiaux de la première liaison. Les exemples ont une hauteur libre de 2,50 m et un espacement de 3 m. La porte basse mesure 1 × 2,10 m, la fenêtre haute 1,50 × 1,40 m et son seuil est à 1 m.

| Configuration | Niveaux | Extérieur / intérieur | Débit signé en m³/s |
|---|---:|---:|---:|
| Équilibre | 3 | 20 / 20 °C | 0 |
| Hiver | 2 | −5 / 20 °C | +2,140 |
| Hiver | 4 | −5 / 20 °C | +2,966 |
| Hiver | 8 | −5 / 20 °C | +3,541 |
| Été | 4 | 35 / 22 °C | −1,958 |
| Hiver avec extraction basse | 4 | −5 / 20 °C | −3,826 |
| Hiver, extérieur fermé | 4 | −5 / 20 °C | 0 |

Le test analytique remplace les deux ouvrants de façade par des orifices de 0,40 m de haut. Pour trois résistances en série, le débit massique attendu est √(Δpthermique / ΣR), avec R = 1 / (2 ρamont (Cd A)²). Le test vérifie la concordance à 10⁻⁵ kg/s près, puis le débit divisé par deux lorsque Cd est divisé par deux. Les tests couvrent aussi les échanges à travers une porte unique, les pièces isolées, les traceurs, les changements de vent avec deux foyers, l’import et les 23 situations. Lancer `node --test tests/*.test.cjs` depuis la racine.

## Limites

Il s’agit d’un modèle multizone quasi stationnaire. La densité moyenne commande la poussée thermique. Les couches thermiques ont une épaisseur imposée. Le rendu en coupe utilise un dégradé continu. Avec C en g/m³, le facteur visuel vaut 1 − exp(−√(C / 0,15)). Quand C augmente, le gris fonce et le voile s’étend depuis le plafond. La même loi s’applique quand C diminue. Elle ne définit aucune interface physique et ne modifie pas le transport. Les particules montantes dépendent du courant de fumée entre les niveaux et s’immobilisent à la pause.

Le modèle ne résout ni les jets turbulents, ni la compressibilité, ni les champs tridimensionnels de vitesse, ni une interface de fumée mobile comme dans une étude spécialisée. Il ne remplace pas une simulation CFD (*Computational Fluid Dynamics*). Les contrôles sont numériques et analytiques, sans validation expérimentale du bâtiment ou du matériel.
