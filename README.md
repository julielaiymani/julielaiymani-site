# Julie Laiymani — Portfolio

Static site built with [Eleventy](https://www.11ty.dev/). Each project is one text file,
and a single template builds every project page.

## Variante horizontale (branche `version-horizontale`)

Cette branche est une variante de la version avec Gallery (branche `refonte-portfolio`, intacte).

- **Cadre fixe** : nom et titre en haut à gauche, Projects / About en haut à droite, email et
  réseaux en bas à gauche, crédit en bas à droite. Les quatre zones restent en place, sans fond,
  dégradé ni flou. Leur hauteur réelle est mesurée (script `page-frame` dans `base.njk`).
- **Home** : l'Index seul, centré verticalement (pas de Gallery ni de sélecteur Index / Gallery).
- **Pages projets** : titre, description, Client et Roles en haut de la zone centrale ; dessous,
  une bande d'images qui défile horizontalement (cover, puis la galerie dans l'ordre, puis More
  projects). Chaque image garde ses proportions. Sur ordinateur la page ne défile pas : molette ou
  trackpad, glisser à la souris, flèches ← → (et ↑ ↓, Page préc. / suiv., Début / Fin). Sur
  téléphone la page défile normalement et la bande se balaie au doigt. Une ligne fine sous la
  bande indique la position. Code : section 17 de `main.css`, `initStrip` dans `main.js`.
  Le `layout` des lignes de galerie (`full`, `pair`, `inset`) n'est pas utilisé dans cette variante.
- **About** : inchangé (fondu, fond translucide ; sur une page projet, la molette fait défiler
  les images dessous).

Passer d'une version à l'autre (Terminal, dans le dossier du site) :

```sh
git checkout version-horizontale   # cette variante
git checkout refonte-portfolio     # la version avec Gallery
```

## Voir le site en local

À faire une seule fois (installe Eleventy dans le dossier `node_modules/`) :

```sh
cd ~/Sites/julielaiymani-site
npm install
```

Ensuite, chaque fois que tu veux prévisualiser :

```sh
npm start
```

Ouvre **http://localhost:8080** dans ton navigateur. La page se recharge toute seule à chaque
modification. `Ctrl + C` dans le Terminal arrête la prévisualisation.

La première fois, la génération des images prend un peu de temps : Eleventy crée des versions
optimisées (WebP et JPEG, plusieurs tailles) dans `_site/img/`. Tes fichiers originaux ne sont
jamais modifiés.

## Où se trouve quoi

| Fichier ou dossier | Rôle |
|---|---|
| `src/projects/<projet>.md` | Un fichier par projet : titre, client, rôles, texte, ordre des images |
| `assets/projects/<projet>/` | Tes images originales (cover + photos numérotées) |
| `src/_data/site.json` | Ton nom, ta phrase d'accroche, email, Instagram, Behance, année |
| `src/about.njk` | Le texte de la page About |
| `src/index.njk` | La Home (intro, index, grille de projets) |
| `src/_includes/` | Les gabarits communs (en-tête, footer, page projet) |
| `src/assets/css/main.css` | Tous les styles ; les couleurs, tailles et espacements sont en haut du fichier |

## Tâches courantes

**Modifier un titre, un texte, un client ou des rôles** : ouvre `src/projects/<projet>.md`.
Le texte de description se trouve sous la deuxième ligne `---`. Mets `*entre astérisques*`
pour l'italique.

**Changer l'ordre des projets** : modifie le chiffre `order:` dans chaque fichier projet.

**Remplacer un mockup** : remplace le fichier dans `assets/projects/<projet>/` en gardant
exactement le même nom. Rien d'autre à faire. Si le nouveau fichier change de format
(par exemple `.png` → `.jpg`), mets à jour son nom dans le fichier projet.

**Ajouter une image à une galerie** : copie l'image dans le dossier du projet, puis ajoute
une ligne dans `gallery:` à l'endroit voulu :

```yaml
  - layout: full          # full = pleine largeur, pair = deux images côte à côte, inset = centrée
    images: [koolsa-photo5.png]
```

**Changer le cadrage d'une cover** (quand elle est recadrée sur la Home ou en haut de la page projet) :
modifie `position:` sous `cover:`. Le premier chiffre est horizontal, le second vertical
(`50% 0%` = haut, `50% 100%` = bas).

**Gallery de la Home** : deux colonnes de cadres carrés, la colonne de droite décalée vers le bas. L'image utilisée est `preview:` si elle existe, sinon la cover (recadrée au centre, ou selon `position:`). Pour un cadre carré en haut de la page projet, ajoute `ratio: 1 / 1` sous `cover:`.

**Ajouter un projet** : duplique un fichier de `src/projects/`, renomme-le
(par exemple `mon-projet.md`), crée le dossier `assets/projects/mon-projet/` avec
`mon-projet-cover.jpg` et les photos, puis adapte le contenu du fichier. La page sera
disponible à l'adresse `/mon-projet/`.

**Modifier tes liens de contact** : `src/_data/site.json`.

Si une image indiquée dans un fichier n'existe pas encore, le site affiche un cadre en pointillés
avec le nom du fichier attendu, au lieu de planter.

## Vidéos et animations

**Vidéos du site** : les fichiers originaux restent dans `assets/projects/<projet>/`. Le site
utilise des versions allégées (sans son, H.264) dans `assets/projects/<projet>/web/`, chacune
avec une image fixe du même nom en `.jpg` (affichée avant la lecture ou si la vidéo est coupée).

- **Cover animée** : dans le fichier projet, sous `cover:` ajoute
  ```yaml
  coverVideo:
    file: web/coralium-video-logo.mp4
    fit: cover      # cover = remplit le cadre, contain = vidéo entière sur fond noir
  ```
- **Vidéo dans la galerie** : une ligne de galerie avec un `.mp4` à la place d'une image :
  `- layout: full` / `images: [web/coralium-video-posters.mp4]`.
- Pour créer une nouvelle version web depuis un original (avec ffmpeg) :
  `ffmpeg -i original.mp4 -an -vf scale=1600:-2 -c:v libx264 -crf 25 -movflags +faststart web/nom.mp4`
  puis l'image fixe : `ffmpeg -ss 1 -i web/nom.mp4 -frames:v 1 -q:v 3 web/nom.jpg`.

Les vidéos sont muettes, tournent en boucle dès qu'elles sont à l'écran (elles se mettent en
pause hors écran pour économiser la batterie). Seul le mode Économie d'énergie de macOS/iOS
peut bloquer la lecture automatique : l'image fixe s'affiche alors.

**Home, Index / Gallery** : la Home s'ouvre sur l'Index (liste à la taille de l'écran) ; les
boutons « Index » et « Gallery » dans l'en-tête basculent vers la grille de projets. Le choix
est gardé pendant la visite.

**Aperçu dans l'index de la Home** : par défaut c'est la cover. Pour une autre image (par exemple
un recadrage vertical), ajoute dans le fichier projet :
```yaml
preview:
  file: koolsa-cover-vertical.jpg
```

**Curseur personnalisé** : section 13 de `src/assets/css/main.css` (forme) et module
`initCursor` dans `src/assets/js/main.js`. Il n'apparaît qu'avec une souris ; sur mobile et
tablette, rien ne change.

**Comparer avec et sans animations** : ouvre `http://localhost:8080/?motion=off` (toutes les
animations et transitions coupées pour le reste de la visite) et `?motion=on` pour les remettre.
Pratique avec deux onglets côte à côte. Le réglage « Réduire les animations » du Mac montre la
version accessible (fondus courts, sans mouvement).

**Transition d'ouverture d'un projet** : ajoute `openTransition: true` dans le fichier du projet
(actif pour Faith in Faces et Hadal Zone). Depuis la Gallery, la cover se déplace jusqu'en haut de
la page sans être déformée ; depuis l'Index, elle se découvre par un masque vertical. Le code est
dans `src/_includes/partials/open-transitions.njk`.

**Index au clavier** : ↑ / ↓ passent d'un projet à l'autre.

**Index en un écran (desktop)** : en vue Index, la page tient exactement dans la hauteur du
navigateur (en-tête + covers + liste + footer). S'il y a un jour plus de projets que de place,
la liste défile seule. Espacements à régler dans `main.css` : `--row-pad` (hauteur des lignes,
dans `.index__link` et `.index__item.is-active .index__link`) et la section 15.
La liste et l'aperçu sont centrés verticalement entre l'en-tête et le footer. Pour que le
survol ne fasse pas bouger la liste, `reserveListHeight()` (dans `main.js`) mesure la liste avec
chaque ligne ouverte et lui donne la plus grande hauteur comme minimum.

**Footer en bas** : chaque page fait au moins la hauteur de l'écran (`body` en flex, `main` qui
prend la place restante). Sur About (≥ 768 px), texte et portrait sont centrés dans cet espace.

**En-tête fixe** : il reste en haut sur toutes les pages (section 5 de `main.css`). Sur téléphone,
Projects et About restent visibles dans le header (pas de menu burger).

**Animations** : toutes dans la section 12 de `src/assets/css/main.css` (durées et courbes dans
les variables `--dur-*` et `--ease-*` en haut du fichier) et dans `src/assets/js/main.js`.
Les transitions entre pages fonctionnent dans Chrome et Safari récents ; ailleurs, la page change
normalement.

## Typographies

- **Field Gothic No.83 Med XWide** : chargée depuis le kit Adobe Fonts `dpm0vji`
  (dans `src/_includes/layouts/base.njk`).
- **IBM Plex Mono** (Light, Regular, Italic, Light Italic) : hébergée dans
  `src/assets/fonts/ibm-plex-mono/`, sous licence SIL Open Font License (`OFL.txt`).

## Générer le site final

```sh
npm run build
```

Le site complet est écrit dans `_site/`. Ce dossier n'est pas versionné : il est régénéré à
chaque publication.

## Transitions de page (test)

**Page projet qui monte** : un projet avec `pageTransition: slide` dans son fichier (pour l'instant
Koolsa seulement) s'ouvre en montant depuis le bas de l'écran, depuis l'Index comme depuis la Gallery,
et recouvre la page précédente. Au retour (Projects ou bouton Retour), la page redescend et révèle
la vue précédente, à la même position de défilement. Le header reste fixe. Pour l'appliquer à un
autre projet, ajoute la même ligne dans son fichier.

**About en surimpression** : About s'ouvre en fondu au-dessus de la page en cours (fond sombre
semi-transparent, 90 %). About reste immobile : la page dessous continue de défiler et garde sa nouvelle position à la fermeture. Fermeture : bouton Close, Échap, bouton Retour du navigateur, ou Projects sur
l'Index / Gallery. Ouvrir /about/ directement affiche toujours la page About normale.

**Réglages à tester dans l'adresse** (gardés pendant la visite, aucun bouton visible) :
`?slide=800` (durée de la montée en ms), `?veil=90` (opacité du fond About en %),
`?fade=600` (durée du fondu About en ms).
Exemple : `http://localhost:8080/?slide=900&veil=75&fade=500`. Valeurs par défaut dans `main.css`
(sections 12 et 16). Sur téléphone la montée dure 650 ms. Avec « réduire les animations », pas de
mouvement.

## Cadre de page

Le header reste fixe en haut de toutes les pages, sans fond, dégradé ni flou. Tout ce qui est
dessous (contenu puis footer) défile dans sa propre zone (`.scroller` dans `base.njk`), qui commence
juste sous le header : séparation nette. Le footer arrive en fin de contenu (en bas de l'écran sur
les pages courtes). Sur ordinateur, la vue Index tient exactement dans l'écran, liste centrée.
Le sélecteur Index / Gallery fait partie du contenu et défile avec la Gallery. La position de
défilement est gardée par page (Retour, retour à l'Index / Gallery). About ouvert : la molette fait
défiler les projets dessous.
