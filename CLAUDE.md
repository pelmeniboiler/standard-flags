# House rules for Standard

These are Wendy's standing rules for the flags and the fonts. They came with them from pelmeniboiler.github.io, where
they were built until December 2026, and they apply to every change.

## What it is

Standard (Standard Typeface Alternative Non-color Display Approach for Regional Designators): every flag on
pelmeniboiler.github.io, drawn in two colours and hatching (build/flags.mjs → dist/flags/<key>.svg, with index.json,
modes.json and tweaks.json for the site's flag tweaker), and as two fonts anyone can install (build/flagfont.mjs →
dist/Standard.* and dist/Standard-Mini.*): one colour, a flag emoji typed in them becomes its flag. Standard is traced
720 pixels high; Standard-Mini ("Mini", not "Light": Wendy's name, so it isn't taken for a light theme's) 120 high, for the web and small text, a flag as light traced at 720 keeping Standard's
outline. Their licence, LICENSE (CC BY-SA 4.0, every flag's credit), is kept by hand and copied to
dist/Standard-LICENSE.txt; the flags' sources and licences, LICENSE-flags.txt, to dist/flags/LICENSE.txt.

## The flags

- Emoji are monochrome. Every flag's key is two letters, or two letters, a dash and letters or digits (ge-ab, us-gad,
  cz-prague), so it copies as a flag emoji (Regional Indicators, or the black flag and tag letters).
- No black or white in a flag: only var(--flag-dark), var(--flag-light) and hatching between them, and the edge in
  var(--text-color). The site colours them per theme (build/flag-images.mjs there).
- Flags are the theme's two colours plus hatching (build/flags.mjs → dist/flags/<key>.svg; from flag-icons, hata,
  Commons and build/flags-extra, licences in LICENSE-flags.txt). Every flag is 4:3 by a content-aware squeeze (plain stripes and fields give, cantons
  and emblems keep their shape); square flags stay square. Wendy's calls: TW's field and canton may share a colour;
  a thin border never merges with the field beside it; a small detail is never hatched, nor surrounded by hatching;
  PNG's bird is black on white; VT's field is black; Wales is unhatched; KP, LC, TZ, TL, AW, CU and PA are two colours (AW's star white); tricolours that
  would come out the same are their arms on white (build/flags-extra/arms), and so are PL, AZ, MC, SD, DPR, LPR, RU-DA, BA-SRP and OSE, and the ones she marked for arms (BO, CZ, DZ, GF, GH, GM, GW, IC, IS, LV, LY, MG,
  MM, MU, MW, PMR, RS, SI, SK, VE; BV and SJ Norway's); BL is its own flag, not France's, and so are France's
  other places with flags of their own; MF is its old arms, the pelican's; MD and CX white, no black band or hatching around their emblems; KR's and PT's
  light parts white, outlined; DZ's crescent and JO's, KM's and SS's triangles outlined; NO's field hatched (not IS);
  BD's disc outlined (not PW); where hatching muddles a flag, what would be hatched is dark, outlined in light
  (OUTLINE in build/flags.mjs, chosen flag by flag; BB, BA, BY, BF, DO and AX stay hatched, her pick); AZ's ends cut rather than its star squeezed; flags
  that aren't rectangles (NP's pennants, OH's swallowtail, the Byzantine fly, the Ayyubids' tails, Prague's scalloped tail, Venice's six tails) are never squeezed: drawn whole at their own proportions
  in the 4:3 frame, outlined along their own edge (SHAPED); JM is its arms on white (Scotland already has the saltire); SH is Saint Helena's own flag, AC and TA Ascension's and Tristan da Cunha's, all drawn at 4:3 so their arms aren't squeezed; LPR's whole star
  dark. Where outlined shapes meet, the one nearer the top left is in front (its band falls on the other); KR's
  outline is thinner; VE's red stripe is white; letters are never squeezed apart; MQ is the snake flag; the Rif is two colours.
  Her historical flags (EXTRA in build/flags.mjs, the emoji viewer's Historical flags) are Commons' drawings she chose,
  or traced and drawn here from her pictures; SPQR is square, the aquila atop, no ground (SHAPED_SQUARE); gone countries go by their old ISO codes (SU, RH);
  SU and Sulu are cut at the fly, not squeezed (CUT_RIGHT); Zanzibar's ends are cut, its disc round (CUT_ALL), and Donetsk's and Zaporizhzhia's (UA-14, UA-23: not squished at the left); Belgorod's fields outside the cross are white;
  Navarre is squeezed evenly; Rhodesia is redrawn at 4:3, three even bands; the Islands of Refreshment are two colours. Her calls in the site's /tools/flagtweak.html (build/flag-tweaks.json, here) win over the sets in build/flags.mjs,
  her layer order, hidden layers, outline width and colour and edge width included (the build marks layers data-l,
  outlines data-o and the edge data-edge for its editor).

## Words

- G-d is never written out, in any language (English G-d, Hebrew אלקים or יי, Spanish D-os, Latin D-o…), in content,
  data or code; code that must find the Name spells it only at run time (from G-d, or from escapes). Every mention
  is hyphenated, for respect, flags included (EDITS in build/flags.mjs): the shahadas' (the Islamic State's flag's, its
  seal's too), Iraq's and Iran's Arabic is cut between its two lams with a dash in the gap (Iran's emblem, the Name
  drawn, has its sword parted); the states' mottos read G-D; El Salvador's and the Dominican Republic's DIOS reads
  D-OS; Monaco's DEO reads D-O.
- Her spelling and design decisions are hers; record them here, don't invent them.

## Workflow

- `npm ci`, `pip install fonttools brotli`, then `CHROMIUM_PATH=/opt/pw-browsers/chromium npm run build` (or leave
  CHROMIUM_PATH out where Playwright's own Chromium is installed): `npm run flags` (flag-icons and hata come pinned in
  node_modules), then `npm run fonts`. `FLAGS_ONLY=us-ga,fr FLAGS_OUT=/tmp/x npm run flags` tries a change on a few.
- The build is reproducible: the same sources and the same Chromium make the same bytes.
- `npm run build` also draws the README's pictures (build/docs.mjs → docs/), committed by CI with dist/.
- dist/ is what the site and everyone else use. CI rebuilds it on `main` and commits it; when it changed, it also tags
  and releases a new version (a patch bump, or the version in package.json if that is higher). jsDelivr serves each
  tag: cdn.jsdelivr.net/gh/pelmeniboiler/standard-flags@vX.Y.Z/dist/…. A pull request gets dist/ as a workflow
  artifact instead, and need not commit it.
- pelmeniboiler.github.io takes this repo's latest release whenever it builds (dist/ at the tag, through jsDelivr),
  and rebuilds daily: a release here is on the site within a day. main is prod: don't merge what isn't ready. The
  repo must stay public for jsDelivr to serve it.
