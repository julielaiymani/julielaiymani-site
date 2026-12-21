# Julie Laiymani — Portfolio

Static site built with [Eleventy](https://www.11ty.dev/). Each project is one text file,
and a single template builds every project page.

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

**Changer le module d'un projet sur la Home** : `home: module:` accepte `full`, `portrait`,
`landscape` (à placer juste après un `portrait`) ou `offset`.

**Ajouter un projet** : duplique un fichier de `src/projects/`, renomme-le
(par exemple `mon-projet.md`), crée le dossier `assets/projects/mon-projet/` avec
`mon-projet-cover.jpg` et les photos, puis adapte le contenu du fichier. La page sera
disponible à l'adresse `/mon-projet/`.

**Modifier tes liens de contact** : `src/_data/site.json`.

Si une image indiquée dans un fichier n'existe pas encore, le site affiche un cadre en pointillés
avec le nom du fichier attendu, au lieu de planter.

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
