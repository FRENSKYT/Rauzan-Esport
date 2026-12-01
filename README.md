# Rauzan Esport — site vitrine

Site de présentation de l'équipe esport VR **Rauzan Esport** (circuit EVA), destiné aux sponsors.
Aucune installation nécessaire : ouvrez simplement `index.html` dans un navigateur.

## Organisation du code (MVC)

```
index.html                 Squelette de la page (sections vides)
css/style.css              Apparence (couleurs dans :root en haut du fichier)
js/model/data.js           MODEL      → toutes les données : textes, joueurs, matchs, sponsors…
js/views/views.js          VIEW       → gabarits HTML de chaque section
js/controller/app.js       CONTROLLER → relie les données aux gabarits, calcule les stats
assets/logo/               Logo de l'équipe
assets/joueurs/            Photos des joueurs
assets/sponsors/           Logos des partenaires
```

**Pour 95 % des modifications, seul `js/model/data.js` est à éditer.**

## Modifications courantes

### Ajouter le logo de l'équipe
1. Copiez votre fichier dans `assets/logo/` (PNG transparent ou SVG idéalement), ex. `logo.png`.
2. Dans `js/model/data.js` :
   ```js
   equipe: {
     ...
     logo: "assets/logo/logo.png",
   ```
Le logo remplace l'éclair dans le menu et dans le grand visuel du haut.

### Ajouter la photo d'un joueur
1. Copiez la photo dans `assets/joueurs/` (format carré conseillé, ~400×400 px), ex. `frenskyt.jpg`.
2. Dans `js/model/data.js` :
   ```js
   { pseudo: "FRENSKYT", role: "Capitaine", capitaine: true, photo: "assets/joueurs/frenskyt.jpg", reseaux: [] },
   ```
Sans photo (`photo: ""`), l'initiale du pseudo est affichée.

### Ajouter / retirer un joueur
Ajoutez ou supprimez une ligne dans `roster.joueurs`. Liens réseaux optionnels :
```js
reseaux: [{ nom: "Twitch", lien: "https://twitch.tv/monpseudo" }]
```

### Ajouter un match
Ajoutez une ligne **en haut** de `resultats.matchs` (du plus récent au plus ancien) :
```js
{ equipeA: "Rauzan Esport", scoreA: 2, equipeB: "Adversaire", scoreB: 1, division: "Division 1", round: "Round 1" },
```
Les chiffres du haut de page (matchs gagnés, manches) se recalculent tout seuls,
et une défaite s'affiche automatiquement en rouge.

### Ajouter un sponsor
1. Copiez son logo dans `assets/sponsors/`.
2. Dans `sponsors.partenaires` :
   ```js
   partenaires: [
     { nom: "Boutique Gaming", logo: "assets/sponsors/boutique.png", lien: "https://exemple.fr" }
   ],
   ```
Pour cacher l'encadré « Votre logo ici », mettez `emplacementLibre.afficher` à `false`.

### Changer les couleurs
En haut de `css/style.css`, modifiez les variables (`--gold`, `--win`, …).

## Astuce
Si une image ne s'affiche pas, vérifiez le chemin (majuscules/minuscules comprises) :
le site affiche alors l'éclair ou l'initiale, et la console du navigateur (F12) indique le fichier introuvable.
