# rehoprince.github.io

Portfolio of Rehoboth Princewill: Home, Work, About, and a Contact section on every page.
Plain HTML, one CSS file and one small script for the light/dark switch. No build step and no backend.

## What's in the folder

```
index.html            Home: claim, three case cards, contact
work.html             Four cases, each with the problem, what I did and decided, and what came of it
about.html            Portrait, bio, toolkit, credentials
style.css             Every colour, font and size; light and dark mode
theme.js              The light/dark switch in the header (remembers the visitor's choice)
favicon.svg           RP monogram (browser tab)
apple-touch-icon.png  RP monogram (phone home screen)
.nojekyll             Tells GitHub Pages to serve the files as they are
assets/               Images, section drawings, video clips
```

## How the code stays tidy

- **Colours, fonts and spacing live only in `style.css`.** Each colour is written once as `light-dark(LIGHT, DARK)` at the top of the file.
- **Dark mode** starts from the visitor's device setting. The moon/sun button in the header switches it, and `theme.js` remembers the choice. The Flower demo switches with it.
- **The header, nav and Contact section are copied into all three pages.** Each copy is marked with a `SHARED` comment. If you change one, change all three.
- **Unfinished content is hidden in `TODO` comments**, with a note on what goes there. Search the files for `TODO` to find every gap.

## After changing style.css or theme.js

Raise the number after `?v=` in the `<head>` of all three pages, for example `style.css?v=3` → `style.css?v=4`.
Browsers keep old copies of these files; a new number makes every visitor's browser fetch the new one.

## See the site on your computer

```
cd rehoprince.github.io
python -m http.server 8000
```

Then open http://localhost:8000. Fonts and the Flower demo need an internet connection.

## Publish an update

```
git add .
git commit -m "Describe the change"
git push
```

The live site updates within about 10 minutes.
