# Canyon Carnage — Pitch V0.4

## Présentation en ligne

[Voir la présentation Canyon Carnage](https://hiergaut.github.io/canyon-carnage-pitch/)

27 slides, deux vidéos locales, sans framework ni installation. Ouvrir index.html dans Firefox ou Chrome après extraction du ZIP. Pour tester via HTTP : `python -m http.server 8000`, puis http://localhost:8000.

## Modifier la présentation
- `index.html` : chaque slide est une section, avec un attribut `data-title` et des notes `data-notes`. Modifier `src="assets/..."` pour une image, ou `style="--bg:url(assets/...)"` pour un fond. On peut aussi remplacer directement les fichiers dans assets en gardant leurs noms et formats.
- `style.css` : design et compositions.
- `script.js` : navigation, plein écran, sommaire, notes, mode vitrine.
- `assets/team/` : quatre portraits.
- `assets/video/trailer.mp4` et `assets/video/streamers.mp4` : vidéos H.264/AAC. Lecture manuelle. Le trailer est recompressé pour GitHub.

Flèches gauche/droite, PageUp/PageDown, Home/End, F plein écran, N notes, O sommaire. Les vidéos sont mises en pause quand on quitte leur slide.

## GitHub Pages
Créer un dépôt dédié public, puis lancer depuis ce dossier :

```bash
git init
git add .
git commit -m "Canyon Carnage pitch V0.4"
git branch -M main
git remote add origin https://github.com/USERNAME/canyon-carnage-pitch.git
git push -u origin main
```

Dans Settings > Pages, choisir Deploy from a branch, main, / (root). Le fichier .nojekyll est inclus. Utiliser Git en ligne de commande : les vidéos dépassent la limite d'envoi via l'interface web, mais chacune reste sous 100 Mio.

Avant publication publique : vérifier les droits de diffusion des portraits, logos, capture DOOM et vidéos des streamers, ainsi que l'indépendance des avis cités. Aucun rapport confidentiel ni code source du jeu n'est inclus. Conserver une copie locale pour le festival.

## V0.5 — Français / English

Les drapeaux FR et EN sont dans la barre de navigation. Le français est sélectionné à chaque ouverture ; changer la langue ne change pas la slide ni les médias. Le sommaire et les notes suivent la langue choisie.

Pour traduire ou modifier un texte, modifier le français dans `index.html` et la paire correspondante dans `translations.js` (clé française, valeur anglaise). Les textes non traduits restent tels quels. Les captures, logos et vidéos sont identiques dans les deux langues.

Pour mettre à jour une V0.4 personnalisée sans écraser ses images ou vidéos, copier uniquement `translations.js` et `language.js` à côté de `index.html`, et ajouter avant `</body>`, après le script de navigation :

```html
<script src="translations.js"></script>
<script src="language.js"></script>
```
