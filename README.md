# Standard

**Standard Typeface Alternative Non-color Display Approach for Regional Designators**: every flag, in one colour.
Type a flag emoji and get its flag: 🇫🇷, 🇯🇵, or a subdivision's black flag and tag letters (🏴 g b s c t, cancel → Scotland).
See them all in the [emoji viewer](https://pelmeniboiler.github.io/tools/emojiviewer.html#flags).
[Read more here](https://pelmeniboiler.github.io/blog/the-glyphs-no-monochrome-emoji-font-dare-touch/en/): *The Glyphs no
Monochrome Emoji Font Dare Touch*.

![Flags typed in Standard Mini in a line of text, and Standard at 96 pixels](docs/fonts.png)

Two fonts:

- **Standard**: each flag traced 720 pixels high, every detail of a seal's engraving (about 0.9 MB as woff2).
- **Standard-Mini**: the same flags with the detail text size shows, for the web (about 0.4 MB as woff2).

And the drawings they are made from, in `dist/flags/<key>.svg`: each flag in two colours and hatching, drawn with
`var(--flag-dark)`, `var(--flag-light)` and its edge in `var(--text-color)`, so a page colours them as it likes.

![The same flag drawings in two pairs of colours](docs/drawings.png)

Every flag, in Standard Mini:

![Every flag, typed in Standard Mini, in order of its key](docs/flags.png)

## Use it

Download the fonts from the [latest release](https://github.com/pelmeniboiler/standard-flags/releases/latest), or on
the web:

```css
@font-face {
    font-family: 'Standard Mini';
    src: url('https://cdn.jsdelivr.net/gh/pelmeniboiler/standard-flags@1/dist/Standard-Mini.woff2') format('woff2');
    unicode-range: U+1F1E6-1F1FF, U+1F3F4, U+E0020-E007F;
}
.flag { font-family: 'Standard Mini', sans-serif; }
```

A drawing: `https://cdn.jsdelivr.net/gh/pelmeniboiler/standard-flags@1/dist/flags/fr.svg` (the list of keys is
`dist/flags/index.json`).

## Change it

Open a pull request against `build/`. CI builds the flags and the fonts and attaches them to the run, so you need
nothing installed; once merged, it publishes a release. To build them yourself:

```bash
npm ci && pip install fonttools brotli && npm run build
```

`npm run build` also draws the pictures here (`docs/`, by `build/docs.mjs`).

`build/flags.mjs` makes each flag two colours and hatching from flag-icons, hata, Wikimedia Commons and the drawings
in `build/flags-extra/`; `build/flag-tweaks.json` holds Wendy's calls from the site's flag tweaker.
`build/flagfont.mjs` traces them (`build/trace.mjs`) and `build/flagfont.py` makes the fonts with fontTools.
CLAUDE.md has the design rules.

## Credits

CC BY-SA 4.0 ([LICENSE](LICENSE), with every flag's credit). Made by Claude, with Wendy. The flags are from
[flag-icons](https://github.com/lipis/flag-icons) (MIT), [hata](https://www.npmjs.com/package/@johnmorrisdotca/hata)
(MIT; its flags public domain or CC0, from Wikimedia Commons) and Wikimedia Commons: [LICENSE-flags.txt](LICENSE-flags.txt).
