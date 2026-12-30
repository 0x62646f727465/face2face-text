# face2face-text

Un thème [Hugo](https://gohugo.io/) avec un seul objectif : **afficher un texte face à un autre**. La mise en page s'adapte à l'écran (responsive design) :

- **sur ordinateur et tablette, les deux textes sont côte à côte**, comme un livre de poche bilingue ouvert : l'original à gauche, la traduction à droite ;
- **sur petit écran, un texte passe en dessous de l'autre**, strophe par strophe : chaque passage reste à côté de sa traduction.

Pour des paroles de chansons, des poèmes, ou tout texte découpé en strophes ou en paragraphes.

[Démonstration](https://llwl.bl.lc/public/) · [Complete documentation in English](README.md)

## Installer

Il faut Hugo 0.158.0 ou plus récent, en édition standard. À la racine du site :

```sh
git submodule add https://github.com/0x62646f727465/face2face-text.git themes/face2face-text
```

Puis, dans `hugo.toml` :

```toml
theme = 'face2face-text'
locale = 'fr-FR'
defaultContentLanguage = 'fr'
```

## Ajouter un texte

```sh
hugo new --kind text chansons/ma-chanson
```

La commande crée un dossier avec :

- `index.md` : titre, date, langue d'origine (`original`), auteur (`author`), année (`year`), titres traduits (`titles`), et sous l'en-tête une note facultative affichée sous le livre ;
- `en.txt`, `fr.txt`… : un fichier de texte brut par langue, un vers par ligne, une ligne vide entre deux strophes.

La construction échoue si le texte d'origine ou toute traduction manque, et prévient si une traduction n'a pas le même nombre de strophes que l'original.

Chaque section de premier niveau est un volume, avec sa propre numérotation. Les pages sont numérotées dans l'ordre des dates, la table est alphabétique.

## Régler

Tous les réglages sont décrits dans la [documentation en anglais](README.md#configuration) : langues des textes, titre de couverture, styles ajoutés, icônes de la barre du haut.

## Licence

[MIT](LICENSE) © B.
