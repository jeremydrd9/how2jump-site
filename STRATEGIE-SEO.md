# Stratégie SEO How2Jump

Préparé le 9 décembre 2026. Rien n'est construit, rien n'est publié, aucun domaine acheté, aucun réglage DNS touché.
Modèle suivi : le site AcneTrack (`/Users/test/jeremydrd9.github.io`, voir `seo/PLAYBOOK.md`).

## 1. Verdict domaine

**Prendre `how2jump.com` et y construire le site. Ne pas rester sur `how2dunk.bsrlabs.xyz`.**

| Critère | Constat (mesuré le 9 déc 2026) |
|---|---|
| Autorité à perdre | Aucune. Note de domaine Ahrefs de `bsrlabs.xyz` : 0. Celle du sous-domaine : 0. |
| Nom | Le sous-domaine dit « how2dunk », l'app s'appelle « How2Jump ». La page affiche « How2Dunk Legal ». Incohérent pour Google comme pour un visiteur. |
| Sous-domaine | Google traite en pratique un sous-domaine comme un site à part. Comme le parent est à 0, il n'y a de toute façon rien à hériter. Un domaine propre accumule les liens sur le nom de l'app. |
| Extension | `.xyz` inspire moins confiance qu'un `.com` dans un résultat de recherche et pour obtenir des liens. |
| HTTPS | Cassé sur le sous-domaine : pas de certificat (GitHub Pages : `https_certificate: null`, `https_enforced: false`). Le site ne répond qu'en http. |
| Disponibilité | `how2jump.com`, `.app`, `.io`, `.co`, et `how2dunk.com` : aucun enregistrement trouvé (RDAP 404, pas de DNS). Probablement libres, à confirmer au panier. |
| Coût | Un `.com` coûte de l'ordre de 10 à 15 $ par an (prix à confirmer chez Namecheap, où est déjà `bsrlabs.xyz`). |

Option à 12 $ de plus : prendre aussi `how2dunk.com` et le rediriger, car la demande la plus forte porte sur le dunk (voir section 3).

À faire par Jérémy, dans cet ordre :
1. Acheter `how2jump.com`.
2. Nouveau dépôt GitHub Pages (comme AcneTrack), domaine personnalisé, « Enforce HTTPS » coché.
3. Garder `how2dunk.bsrlabs.xyz/privacy.html` et `/terms.html` en ligne : la fiche App Store pointe dessus. Les déplacer vers `how2jump.com/privacy` et mettre à jour les URL de la fiche à la prochaine version.

## 2. État des lieux

**Site actuel `http://how2dunk.bsrlabs.xyz/`**
- 3 pages : accueil, `privacy.html`, `terms.html`. Anglais uniquement.
- Accueil : titre « How2Dunk Legal », deux boutons (confidentialité, conditions), un e-mail. Aucun contenu, aucun lien vers l'App Store.
- Pas de `robots.txt` (404), pas de `sitemap.xml` (404), pas de https.
- Coquille : le lien e-mail pointe vers `contact@brslabs.xyz` au lieu de `bsrlabs.xyz`.
- Hébergé sur GitHub Pages, dépôt public `jeremydrd9/how2dunk-legal` (branche `main`). **Ce dépôt n'est pas cloné sur cette machine.**
- Autres dépôts liés : `/Users/test/how2dunk` (l'app, privé), `/Users/test/bsrlabs-site` (site de bsrlabs.xyz, une page).

**Fiche App Store**
- « How2Jump: Jump Higher, Faster », catégorie Sports, gratuit avec abonnement, version 1.6.2 (1er nov 2026).
- 4,73 sur 154 notes (États-Unis). Langue : anglais seulement. iOS seulement.
- Promesse : plan personnalisé de 60 jours, analyse du saut par suivi du corps, coach IA.
- Site déclaré : `http://how2dunk.bsrlabs.xyz/`.

Conséquence : l'app n'existe qu'en anglais et sur iPhone. Le site commence en anglais. Le français et l'allemand viennent après, sur les sujets où la demande existe (section 3).

## 3. Demande mesurée

Méthode : suggestions Google (anglais gl=us, français gl=fr, allemand gl=de), 9 déc 2026. Ce sont des signaux, pas des volumes. Semrush, Ahrefs et Pushrank ne donnent pas de volumes ici.

### Anglais, classé par force du signal

| Rang | Sujet | Ce que Google propose | Lecture |
|---|---|---|---|
| 1 | Dunk selon la taille | « can i dunk at 5'10 », 5'8, 5'7, 5'9, 5'6, 5'11, 6 foot, 5'5, 6'2, 5'4 ; même liste complète pour « can you dunk at », « how to dunk at », « how much vertical to dunk at », « vertical needed to dunk at », « how high do you need to jump to dunk at », « how long does it take to dunk at » | Signal le plus fort et le plus régulier : 7 formulations, chacune déclinée sur 10 tailles. Les résultats actuels sont faibles (petits blogs, pages génériques). |
| 2 | Détente moyenne par âge, sexe, sport | « average vertical jump for a 14 / 13 / 15 / 12 / 16 year old », male, female, nba, nfl, by age, by height ; « good vertical jump for 15 year old » ; « vertical jump percentile calculator », « chart by age » | Très fort, public jeune, donc celui de l'app. |
| 3 | Calculateurs | « dunk calculator » (height and wingspan, in cm, metric, vertical, squat) ; « vertical jump calculator » (flight time, hangtime, video, to dunk, app) ; « standing reach calculator » (from height and wingspan) | Fort mais « dunk calculator » est saturé : Omni Calculator (note 83), The Hoops Geek (51) et des dizaines de clones. On n'y gagne pas seul, on y gagne par les pages par taille. |
| 4 | Allonge debout par taille | « standing reach for 5'10 », 5'9, 6'1, 6'3, 6'4, 6'0, 6'2, 6'5, 6'8 | Fort, simple, peu disputé. |
| 5 | Sauter plus haut, par sport et contrainte | « how to jump higher in basketball / volleyball », at home, no equipment, without weights, in 1 week, off one foot, off two feet ; « how to increase vertical jump by 10 inches » | Fort mais requête de tête disputée (Healthline 92, Verywell 84). Viser les variantes. |
| 6 | Programmes et exercices | « vertical jump program pdf / free / reddit », « vertical jump workout at home », « exercises to jump higher », « dunk workout plan », « depth jumps vs box jumps » | Moyen à fort. Intention proche de l'achat. |
| 7 | Mesurer sa détente | « how to measure vertical jump at home / with phone / without equipment », « vertical jump tester app » | Moyen. Colle à la fonction d'analyse de l'app. |
| 8 | Questions précises | « do calf raises make you jump higher », « how much should i squat to dunk », « squat to dunk calculator », « one foot vs two foot jumping », « how to palm a basketball with small hands », « how to dunk if i can grab rim » | Moyen, peu disputé. |
| 9 | Hauteur du panier | « rim height nba / wnba / by age / youth » | Moyen, réponse factuelle. |
| 10 | Records et célébrités | « highest vertical jump ever », « nba vertical jump record », « shortest person to dunk » | Fort en volume probable, faible en intention. À garder pour plus tard. |

À écarter : « how to dunk » seul (les suggestions sont presque toutes NBA 2K et Roblox), « jump program » (T-Mobile, universités).

### Français

- Fort : « détente verticale moyenne homme / femme », « détente moyenne 14 ans / 15 ans / 16 ans », « détente sèche », « hauteur panier basket » (nba, femme, junior, 6 ans, 10 ans).
- Fort : « augmenter sa détente de 20 cm », « améliorer sa détente basket / volley / handball », « exercice détente basket », « programme détente basket pdf / gratuit / sans matériel ».
- Moyen : « comment sauter plus haut au basket / au volley / pour dunker / en 1 semaine ».
- Faible : « peut on dunker a 1m70 / 1m80 / 1m75 / 1m60 », « taille minimum pour dunker ». Seulement 4 tailles.
- Nul : « calcul détente verticale », « calculateur dunk » (aucune déclinaison).

### Allemand

- Fort : « sprungkraft trainieren » (volleyball, handball, zuhause, ohne geräte, basketball, kinder), « sprungkraft übungen », « sprungkraft trainingsplan pdf ».
- Fort : « jump and reach test » (auswertung, tabelle, bewertung, schule), « sprunghöhe messen », « korbhöhe basketball » (u10, u12, u14, frauen).
- Moyen : « höher springen » (volleyball, basketball, übungen), « durchschnittliche sprunghöhe männer / frauen », « sprunghöhe berechnen (flugzeit, formel) ».
- Nul : le dunk. « dunken lernen » et « dunk rechner » n'ont aucune déclinaison. Pas de pages dunk en allemand.

### Concurrence (note de domaine Ahrefs, 9 déc 2026)

| Site | Note | Rôle |
|---|---|---|
| omnicalculator.com | 83 | calculateur de dunk généraliste |
| topendsports.com | 76 | tests et normes de détente |
| breakthroughbasketball.com | 66 | basket |
| thehoopsgeek.com | 51 | le calculateur de dunk de référence |
| overtimeathletes.com | 46 | programmes |
| pjfperformance.com | 28 | programmes de détente |
| thpstrength.com | 20 | programmes de détente |
| dunkcalculator.com | 19 | calculateur |
| bouncekit.com | 16 | détente |
| verticaljumpworld.com | 8 | blog détente |
| verticaljumping.com | 7 | blog détente |
| acne-track.com (pour comparer) | 15 | |

Lecture : les spécialistes de la niche sont entre 7 et 28, les programmes payants entre 20 et 46. C'est nettement plus accessible que l'acné, sauf sur les requêtes de tête tenues par des sites généralistes à plus de 75.

## 4. Plan

### 4.1 Trois outils, dans cet ordre

**Outil 1 : « Can I dunk? »** (à construire en premier)
- Entrées : taille, envergure ou allonge debout (facultatif, sinon estimée), détente actuelle, hauteur du panier, unités pieds ou centimètres.
- Sorties : détente nécessaire pour toucher le cercle, dunker à une main, à deux mains ; centimètres manquants ; renvoi vers l'app pour le plan.
- Recherches visées : « dunk calculator », « dunk calculator height and wingspan », « dunk calculator in cm », « can i dunk », « how much vertical to dunk ».
- Ce qui le distingue des clones : l'envergure, les deux systèmes d'unités, trois niveaux de dunk, et surtout les pages par taille qu'il alimente.

**Outil 2 : calculateur et test de détente**
- Entrées : temps de vol (chronométré ou lu sur une vidéo), ou marque debout et marque au saut. Calcul physique : hauteur = g × t² / 8.
- Sortie : détente en cm et en pouces, puis position par rapport aux moyennes par âge et sexe, si des normes sourcées existent.
- Recherches visées : « vertical jump calculator », « vertical jump calculator flight time / hangtime / video », « how to measure vertical jump at home », « vertical jump percentile calculator », « sprunghöhe berechnen flugzeit », « jump and reach test auswertung ».

**Outil 3 : calculateur d'allonge debout**
- Entrées : taille, envergure. Sortie : allonge estimée, avec la marge d'erreur.
- Recherches visées : « standing reach calculator », « standing reach calculator from height and wingspan », « standing reach by height ».

Règle pour les trois : les constantes (rapport allonge sur taille, marge au-dessus du cercle pour dunker, normes par âge) viennent d'une source lue et citée sur la page (mesures publiques du NBA Draft Combine, règlements FIBA et NBA, études publiées). Sans source, l'outil affiche une fourchette et le dit.

### 4.2 Familles de pages générées

| Famille | Exemple de page | Recherche visée | Taille | Langues |
|---|---|---|---|---|
| A. Dunk par taille | « Can you dunk at 5'10? » | can i dunk at X, vertical needed to dunk at X, how to dunk at X | 18 pages (4'11 à 6'4) | EN ; FR sur 4 tailles (1m60, 1m70, 1m75, 1m80) ; pas de DE |
| B. Allonge par taille | « Standing reach for 6'1 » | standing reach for X | 15 pages (5'6 à 6'8) | EN |
| C. Détente moyenne par âge, sexe, sport | « Average vertical jump for a 14 year old » | average vertical jump for a X year old, male, female, nba, nfl, volleyball | 12 pages environ | EN, FR, DE (demande présente dans les trois) |
| D. Hauteur du panier par âge et ligue | « Rim height by age » | rim height nba / wnba / youth, hauteur panier basket 10 ans, korbhöhe basketball u12 | 6 à 8 pages | EN, FR, DE |

La famille C n'existe que si on lit des normes publiées. Pas de moyenne inventée.
Chaque page générée porte un calcul propre (pas un texte à trous) et un lien vers l'outil prérempli.

### 4.3 Vingt guides

| # | Guide | Recherche visée | Langues |
|---|---|---|---|
| 1 | How tall do you have to be to dunk? | how tall do you have to be to dunk | EN, FR (taille minimum pour dunker) |
| 2 | How to measure your vertical jump at home | how to measure vertical jump at home / with phone | EN, DE (sprunghöhe messen) |
| 3 | How to jump higher for basketball | how to jump higher in basketball | EN, FR, DE |
| 4 | How to jump higher for volleyball | how to jump higher in volleyball (at home) | EN, FR, DE |
| 5 | How to jump higher at home without equipment | how to jump higher at home no equipment / without weights | EN, FR (sans matériel), DE (ohne geräte) |
| 6 | Can you jump higher in 1 week? | how to jump higher in 1 week / in 5 minutes | EN, FR (en 1 semaine) |
| 7 | How long does it take to dunk? | how long does it take to dunk (after touching rim) | EN |
| 8 | I can grab the rim, how do I dunk? | how to dunk if i can grab rim | EN |
| 9 | One foot vs two foot jumping | one foot vs two foot jumping, how to jump higher off one foot | EN |
| 10 | How much should you squat to dunk? | how much should i squat to dunk, squat to dunk calculator | EN |
| 11 | Do calf raises make you jump higher? | do calf raises make you jump higher | EN |
| 12 | Depth jumps vs box jumps | depth jumps vs box jumps / vs drop jumps | EN |
| 13 | Plyometrics for basketball: where to start | plyometrics for basketball, plyometric exercises for jumping | EN, FR (pliométrie exercice), DE (plyometrie übungen) |
| 14 | Best exercises to jump higher | exercises to jump higher, exercice détente basket, sprungkraft übungen | EN, FR, DE |
| 15 | Free vertical jump program: what a good one contains | vertical jump program free / pdf | EN, FR (programme détente basket gratuit), DE (sprungkraft trainingsplan) |
| 16 | How to increase your vertical by 10 inches: what studies show | how to increase vertical jump by 10 inches, augmenter sa détente de 20 cm | EN, FR |
| 17 | Approach jump vs standing vertical | approach jump vs vertical jump | EN |
| 18 | How to palm a basketball with small hands | how to palm a basketball (with small hands, to dunk) | EN |
| 19 | What is a good vertical jump? | what is a good vertical jump, good vertical jump for volleyball | EN, FR (détente verticale moyenne), DE (durchschnittliche sprunghöhe) |
| 20 | Jumper's knee: when jump training hurts | jumper's knee exercises / treatment | EN, à écrire en dernier, sources médicales obligatoires |

Règles de rédaction : celles du PLAYBOOK AcneTrack. Chaque affirmation sur l'entraînement ou la santé vient d'une étude ou d'un organisme lu pendant la session (PubMed, NSCA, ACSM, règlements officiels). Pas de promesse de gain chiffré. Les guides 6 et 16 disent ce que les études montrent, y compris quand c'est décevant.

### 4.4 Rythme pour un site neuf

| Période | Publication | Ce qu'on mesure |
|---|---|---|
| Semaine 0 | Accueil avec encart App Store, outil 1, 10 pages de la famille A, 3 guides (n° 1, 2, 7), sitemap, Search Console | Mise en ligne propre, https, sitemap accepté |
| Semaines 1 à 4 | 2 guides par semaine, rien d'autre | Part des 14 premières pages indexées |
| Semaine 4 | Point d'étape : si plus de 70 % des pages sont indexées, on ajoute l'outil 2 et les 8 pages restantes de la famille A | Premières impressions par requête |
| Semaines 5 à 12 | 3 guides par semaine, outil 3 puis famille B en un lot de 15 | Clics, installations depuis le site |
| Après | Familles C et D, puis versions FR et DE des sujets marqués | |

Pas de publication massive. Un lot nouveau n'arrive que quand le précédent est indexé.

### 4.5 Première chose à construire

Après l'achat de `how2jump.com` : le site Astro (copie de la structure AcneTrack, anglais seul), l'outil « Can I dunk? » et les 10 premières pages « Can you dunk at [taille] » de 5'6 à 6'2. C'est le signal le plus fort, le moins bien servi, et celui qui mène le plus directement à l'app.

## 5. Points ouverts

- Volumes de recherche inconnus : aucun outil disponible n'en fournit. Le classement repose sur les suggestions.
- La liste des concurrents vient de recherches manuelles, pas d'une analyse de positions.
- Disponibilité des domaines vérifiée par RDAP et DNS, pas chez un registrar.
- Le site FR et DE enverrait vers une app en anglais : à décider avant de traduire.
