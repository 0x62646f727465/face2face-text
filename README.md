# face2face-text

A [Hugo](https://gohugo.io/) theme with one goal: **to show one text facing another**. The layout is responsive:

- **on a computer or a tablet, the two texts are side by side**, like an open bilingual pocket book: the original on the left, the translation on the right;
- **on a small screen, one text goes below the other**, stanza by stanza, so that each passage stays next to its translation.

Made for song lyrics, poems and any text split into stanzas or paragraphs.

[Demo](https://llwl.bl.lc/public/) · [Documentation en français](README.fr.md)

![A song in Italian on the left-hand page and its English translation on the right-hand page](https://raw.githubusercontent.com/0x62646f727465/face2face-text/main/images/screenshot.png)

## Features

- Both pages stay aligned, stanza by stanza. Pointing at a line highlights its translation.
- The reader chooses the language of each page. The last translation used is remembered.
- One plain text file per language: no markup to write.
- Contents with page numbers, a search field and language filters.
- Light and dark themes, following the system setting until the reader chooses.
- Responsive: side by side above 600 pixels wide, one below the other on smaller screens.
- Right-to-left languages.
- No dependencies, no web fonts, no tracking. Written for browsers released since 2012.
- Interface in English, French, Spanish, German and Italian.

![The same page in the dark theme](https://raw.githubusercontent.com/0x62646f727465/face2face-text/main/images/dark.png)

![On a phone, each translated stanza is shown below the original stanza](https://raw.githubusercontent.com/0x62646f727465/face2face-text/main/images/phone.png)

## Requirements

Hugo 0.158.0 or later. The standard edition is enough.

## Installation

From the root of your site:

```sh
git submodule add https://github.com/0x62646f727465/face2face-text.git themes/face2face-text
```

Then add this line to `hugo.toml`:

```toml
theme = 'face2face-text'
```

If you prefer [Hugo Modules](https://gohugo.io/hugo-modules/), import `github.com/0x62646f727465/face2face-text`.

To update the theme later: `git submodule update --remote themes/face2face-text`.

## Adding a text

```sh
hugo new --kind text songs/scarborough-fair
```

This creates a folder with one page and one text file per language:

```text
content/songs/scarborough-fair/
├── index.md
├── en.txt
└── fr.txt
```

Each `.txt` file is named after a language code. Write one line per line, and leave a blank line between two stanzas:

```text
Are you going to Scarborough Fair?
Parsley, sage, rosemary and thyme

Tell her to make me a cambric shirt
Parsley, sage, rosemary and thyme
```

`index.md` describes the text. Anything below the front matter is shown as a note under the book:

```yaml
---
title: Scarborough Fair
date: 2026-01-01
params:
  original: en
  author: Traditional
  year: 1891
  titles:
    fr: La foire de Scarborough
---

Collected in Whitby by Frank Kidson, *Traditional Tunes*, 1891.
```

| Parameter | Required | Description |
| --- | --- | --- |
| `original` | yes | Language code of the original text. A page without it is displayed as an ordinary page. |
| `author` | no | Shown under the title and in the contents. |
| `year` | no | Shown after the author. Any text is accepted, such as `15th century`. |
| `titles` | no | Translated titles, by language code. Defaults to the original title. |
| `contentsPage` | no | Page the contents icon leads to, such as `/songs`. Defaults to the home page. |
| `noindex` | no | Asks search engines not to index the page. |

The build fails when the original text or every translation is missing. It prints a warning when a translation does not have the same number of stanzas as the original.

### Sections

Each top-level section is a volume with its own page numbers. Page numbers follow the `date` of the texts, so adding a text does not renumber the others; the contents are in alphabetical order. When the site has several volumes, the home page lists them one after the other.

The text files are already part of the page. To avoid publishing them separately as well, add this to the `_index.md` of each section:

```yaml
cascade:
  build:
    publishResources: false
```

## Configuration

All settings are optional.

```toml
locale = 'en-US'
defaultContentLanguage = 'en' # language of the interface: en, fr, es, de or it

[params]
  description = 'Songs and their translations'
  noindex = false
  # Title on the cover, one line per line
  coverTitle = """
    Learning Languages
    With Lyrics"""

  # Languages of the texts. This list replaces the default one.
  [[params.textLanguages]]
    code = 'en'
    name = 'English'
  [[params.textLanguages]]
    code = 'ar'
    name = 'العربية'
    rtl = true
```

The order of `textLanguages` is the display order: a text opens with its first available translation. Default languages: English, French, Spanish, German, Italian, Portuguese, Latin, Arabic and Hebrew.

## Customisation

- **Styles**: create `assets/css/custom.css` in your site. It is loaded after the theme's styles. The dark theme sets the `dark` class on `<html>`.
- **Head**: create `layouts/_partials/hooks/head-end.html` to add tags at the end of `<head>`.
- **Top bar**: create `layouts/_partials/hooks/header-end.html` to add icons before the theme switch. Give links the `icon` class.
- **Interface wording**: copy a file from `i18n/` into your site's `i18n/` folder and edit it. To add an interface language, create a new one; contributions are welcome.

## Running the example site

```sh
git clone https://github.com/0x62646f727465/face2face-text.git
cd face2face-text/exampleSite
hugo server
```

The folder must keep the name `face2face-text`. The songs and poems of the example are in the public domain; their translations were written for this theme and are under the same licence.

## Contributing

Bug reports and pull requests are welcome. Scripts must stay in ES5 and styles must avoid custom properties, grid and flexbox, so that old browsers keep working. Before opening a pull request, check that the example site builds without warnings:

```sh
hugo --source exampleSite --panicOnWarning
```

## Licence

[MIT](LICENSE) © B.
