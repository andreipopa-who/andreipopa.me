---
name: andreipopa.me
description: One story, five lenses. A personal hub told as a judo belt, a climbing topo, a Pascal program, a record and a piste map.
colors:
  belt-mat: "#1d4f9c"
  belt-mat-deep: "#163e7c"
  belt-safety: "#f2c230"
  belt-danger: "#c63a2e"
  belt-gi: "#f7f6f2"
  belt-ink: "#14161a"
  belt-ink-soft: "#33363d"
  belt-on-mat-soft: "#dfe7f5"
  belt-rank-green: "#2c8046"
  topo-paper: "#eef0ec"
  topo-paper-2: "#e3e5df"
  topo-wall: "#d9d6cf"
  topo-ink: "#1c1e1d"
  topo-ink-2: "#444846"
  topo-rule: "#b9bcb6"
  topo-yellow: "#f4c20d"
  topo-blue: "#1f6fd1"
  topo-red: "#c62f1c"
  program-desk: "#0000aa"
  program-gray: "#aaaaaa"
  program-white: "#ffffff"
  program-yellow: "#ffff55"
  program-cyan: "#55ffff"
  program-green: "#00aa00"
  program-red: "#aa0000"
  program-black: "#000000"
  record-burst-1: "#f2a83b"
  record-burst-2: "#b4561c"
  record-burst-3: "#3a1a0c"
  record-guard: "#f1ece0"
  record-paper: "#f3ecdd"
  record-ink: "#1d140e"
  record-ink-2: "#5a4636"
  record-rust: "#8e3f12"
  record-cream: "#fff3e0"
  mountain-ink: "#14202d"
  mountain-ink-2: "#22364d"
  mountain-sky: "#9cc9ee"
  mountain-sky-deep: "#5f9ad6"
  mountain-sign: "#f6d21c"
  mountain-blue: "#1f63d6"
  mountain-red: "#e0262b"
  mountain-black: "#121212"
  mountain-green: "#187a3c"
  mountain-body: "#1b2836"
  mountain-muted: "#3d5168"
  dock-default-bg: "#14161a"
  dock-default-fg: "#f7f6f2"
typography:
  belt-display:
    fontFamily: "Archivo, Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "min(clamp(2.4rem, 1rem + 4.6vw, 4.75rem), 7vh)"
    fontWeight: 900
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  belt-headline:
    fontFamily: "Archivo, Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.3rem + 4.4vw, 5.25rem)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.005em"
  belt-body:
    fontFamily: "Zen Kaku Gothic New, Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  belt-label:
    fontFamily: "Archivo, Zen Kaku Gothic New, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.04em"
  topo-display:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "min(clamp(2.3rem, 1.05rem + 2.8vw, 3.35rem), 6.4svh)"
    fontWeight: 800
    lineHeight: 0.93
    letterSpacing: "0"
  topo-body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  program-display:
    fontFamily: "VT323, ui-monospace, Courier New, monospace"
    fontSize: "clamp(2.125rem, 1.45vw + 1.4rem, 3rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0"
  program-body:
    fontFamily: "VT323, ui-monospace, Courier New, monospace"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.25
  record-display:
    fontFamily: "Bowlby One, Rammetto One, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 0.9rem + 3.2vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.01em"
  record-display-ro:
    fontFamily: "Rammetto One, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 0.85rem + 3vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.16
    letterSpacing: "0.01em"
  record-body:
    fontFamily: "Karla, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  mountain-display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "max(2.2rem, clamp(2.5rem, 0.7rem + 3.4vw, 4.5rem))"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.005em"
  mountain-body:
    fontFamily: "Work Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0px"
  topo-dock: "3px"
  belt-button: "4px"
  mountain-button: "4px"
  belt-panel: "6px"
  pill: "999px"
spacing:
  belt-page: "clamp(16px, 4vw, 56px)"
  topo-pad: "clamp(20px, 4vw, 48px)"
  program-pad: "clamp(12px, 2.6vw, 44px)"
  record-gutter: "clamp(1.25rem, 3.6vw, 3.25rem)"
  mountain-pad: "clamp(1.25rem, 3.4vw, 3rem)"
  dock-slot: "44px"
  dock-clearance: "112px"
components:
  lens-dock-default:
    backgroundColor: "{colors.dock-default-bg}"
    textColor: "{colors.dock-default-fg}"
    rounded: "{rounded.pill}"
    height: "{spacing.dock-slot}"
  belt-button-primary:
    backgroundColor: "{colors.belt-ink}"
    textColor: "{colors.belt-gi}"
    typography: "{typography.belt-label}"
    rounded: "{rounded.belt-button}"
    padding: "0 26px"
    height: "52px"
  belt-button-primary-hover:
    backgroundColor: "{colors.belt-mat-deep}"
  topo-button-primary:
    backgroundColor: "{colors.topo-ink}"
    textColor: "{colors.topo-paper}"
    rounded: "{rounded.none}"
    padding: "15px 22px"
  topo-button-primary-hover:
    backgroundColor: "{colors.topo-blue}"
    textColor: "#ffffff"
  program-button:
    backgroundColor: "{colors.program-green}"
    textColor: "{colors.program-black}"
    typography: "{typography.program-body}"
    rounded: "{rounded.none}"
    padding: "0.2em 1.6ch 0.2em 0.6ch"
  record-button-ink:
    backgroundColor: "{colors.record-ink}"
    textColor: "{colors.record-cream}"
    typography: "{typography.record-body}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.6rem"
    height: "3.25rem"
  mountain-button-book:
    backgroundColor: "{colors.mountain-sign}"
    textColor: "{colors.mountain-ink}"
    rounded: "{rounded.mountain-button}"
    padding: "0.85rem 1.45rem 0.8rem"
  mountain-button-book-hover:
    backgroundColor: "#ffffff"
---

# Design System: andreipopa.me

## Overview

**Creative North Star: "One Story, Five Lenses"**

The site tells one story, Andrei Popa's path from Pascal console games to running Squad4.Digital full time, and lets the visitor choose the world it is told in. Each lens is a complete visual world with its own material, palette, type, signature drawing and one authored motion moment: **belt** (a judo dojo seen from above, the default and the brand identity), **topo** (a bouldering guidebook), **program** (a Turbo Pascal IDE in DOS text mode), **record** (a sunburst guitar and an LP's liner notes) and **mountain** (an alpine piste map). The lenses share nothing visual except the lens dock. What they share is structure: the same Story object, the same chapters in the same order, the same page contract.

The design refuses the founder template (portrait, bio, a row of project cards). Each world draws the career as an object native to that world: a stitched belt knotted at green, taped routes on a drawn boulder, procedure calls in a `program … begin … end.` listing, a two-sided tracklist on a pickguard, runs graded blue, red and black down a mountain. Worlds commit fully to their own materials (text-mode hard shadows in program, wood-grain lacquer in record, tatami seams in belt); a device native to one lens is never exported to another.

Density is editorial and generous on the first viewport, then turns into a long reading page in the world's own idiom (guidebook sectors, IDE windows, liner notes, trail signage). The site is static Astro, phone-first in practice (visitors often arrive right after meeting Andrei), and every lens ships in English, Romanian and French.

**Key Characteristics:**
- One Story model (`src/content/types.ts`), written once per language in `src/content/{en,ro,fr}.ts`; five lenses render it.
- Each lens is a full world, scoped under its own root class (`.lens-belt`, `.lens-topo`, `.lens-program`, `.lens-record`, `.lens-mountain`) and `html[data-lens="<id>"]`.
- One shared lens dock, fixed bottom centre, identical in shape and place everywhere; only its indicator slides and its skin follows the lens.
- Lens switching is a View Transition: the headline (`why`) and the primary action (`book`) morph between worlds while the dock stays live.
- One shared easing across the whole site: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Self-hosted OFL fonts only (`src/styles/fonts.css`, files in `public/fonts/`).

### Architecture and contracts

**Routing.** `src/lenses.ts` defines `LANGS = ['en','ro','fr']`, `LENSES = ['belt','topo','program','record','mountain']` and `DEFAULT_LENS = 'belt'`. `lensPath(lang, lens)` gives `/`, `/topo/`, `/ro/`, `/ro/topo/`, `/fr/mountain/` and so on; the default lens owns the language root. `src/pages/[...path].astro` generates all 15 pages from `LANGS × LENSES` and picks the theme component from a `themes` map. `astro.config.mjs` sets `trailingSlash: 'always'` and directory output: every internal link carries the trailing slash.

**Shell.** `src/layouts/Base.astro` wraps every page: `<html lang={story.lang} data-lens={lens}>`, `ClientRouter` (Astro view transitions), the skip link to `#main`, the theme slot, then `LensDock`. The canonical URL of every lens is the belt page of its language (all lenses tell the same story); `hreflang` alternates point to the same lens in each language, `x-default` to English. When `story.reviewed` is false (French today) the page carries `noindex`.

**Adding a lens.** Add the id to `LENSES`, a component at `src/themes/<Lens>.astro` with world assets under `src/themes/<lens>/`, a `copy.ts` there with `en`, `ro` and `fr`, its entry in the `themes` map, a name in every Story's `lenses`, an icon in `LensDock.astro`, an `--_i` index rule for the dock indicator, and a dock skin. The dock indicator math assumes one 44px slot per lens.

**The page contract every lens meets.**
1. Takes `{ story, lens }` props and renders only from `story` plus its own `src/themes/<lens>/copy.ts` (world labels only, in en, ro and fr). No fact, number or name may originate in theme code.
2. A root element `<div class="lens-<id>">`; every rule scoped under it, except page ground and dock skin on `html[data-lens='<id>']`.
3. Sets `html[data-lens='<id>']` background, `color-scheme`, `scrollbar-color`, the body background, and the nine `--dock-*` skin properties.
4. A header with name, role and place, in-page section nav, and `<LangSwitch story lens class="…">` styled in the lens's own idiom (`.lang-switch__list`, `.lang-switch__link`, `[aria-current='true']`).
5. An `<h1>` carrying `story.why` with `transition:name="why"`, and the primary action `story.contact.book` linking `story.contact.bookHref` with `transition:name="book"`. Exactly one element of each name per page.
6. A `<main id="main">` (skip-link target) holding sections with ids `story`, `people`, `values`, `now`, `projects`, `off`, `contact`, covering chapters, circles, values, now, projects, work (approved descriptions only), hobbies, languages and contact (book, email, GitHub, LinkedIn only when set).
7. A footer carrying `story.footer`, with at least 112px bottom padding so the last line clears the dock (belt 112px, topo 120px, program 120px, record 112px, mountain 7rem).
8. Its single authored motion moment gated by `prefers-reduced-motion`; `base.css` also clamps every animation and transition to 0.01ms under reduce.
9. Counts derived from data: chapter, route, track and run counts are never hard-coded (`routes.ts`, `ranks.ts`, `geometry.ts` derive from `story.chapters`).
10. Any script runs on first load and on `astro:page-load` (client-side lens switches can load a module after the event fired) and cleans up on `astro:before-swap`.

**Transition names.** Only three names exist: `why` (the headline), `book` (the primary booking action) and `lens-dock` (set by the dock itself; its old snapshot is hidden and the new one is not animated, so the persisted dock never cross-fades with itself). No lens styles `::view-transition-*` for `why` or `book`; they use the browser's default morph.

## Colors

Five closed palettes, one per lens, each drawn from its world's real materials; no colour is shared between lenses, and the frontmatter prefixes every token with its lens.

### Belt (judo dojo)
- **Competition Mat Blue** (`belt-mat`): the page ground, overlaid with 1 m × 2 m tatami seams and a fine straw grain; also the accent span at the end of the headline (`whyAccent`). `belt-mat-deep` is its shadowed seam and the primary button's hover.
- **Safety Band Yellow** (`belt-safety`): the header and footer band, rank tags, the dock body, selection, focus rings on the mat.
- **Danger Zone Red** (`belt-danger`): only in the boundary strip (red zone over yellow safety area) between sections.
- **Gi Cotton** (`belt-gi`): text panels, woven with a faint 45° cross-hatch and a dashed stitched hem.
- **Belt Ink** (`belt-ink`) and `belt-ink-soft`: text on gi and band; the primary button.
- **On-Mat Soft** (`belt-on-mat-soft`): secondary text on the mat.
- **Rank colours**: white, yellow, orange, green (`belt-rank-green`, the rank worn now), blue, brown and black, each with an ink, an edge and a shade in `belt.css` (`--r-<rank>*`). The rank a chapter maps to comes from `Chapter.rank`.

### Topo (bouldering guidebook)
- **Guidebook Paper** (`topo-paper`, `topo-paper-2`): page and hover rows. **Rock Grey** (`topo-wall`): the wall panel behind the drawing.
- **Topo Ink** (`topo-ink`, `topo-ink-2`) and **Rule Grey** (`topo-rule`): line drawing, 3px section rules, hairline list rules.
- **Tape colours**: finished problems take white, yellow, green, blue, purple, black, orange, brown in order (`src/themes/topo/routes.ts`); the current chapter is always **Project Red** (`topo-red`) and dashed. `topo-yellow` is the start hold and selection; `topo-blue` the focus ring and button hover.

### Program (DOS text mode)
- The 16-colour CGA set, used literally: **Desktop Blue** (`program-desk`) with faint scanlines, **Menu Grey** (`program-gray`) bars and grey windows, **Output Yellow** (`program-yellow`) for the headline, cursor and focus, **Cyan** (`program-cyan`) for hover and selection, **Run Green** (`program-green`) for the active menu item, the button and the dock indicator, **Hotkey Red** (`program-red`) on the first letter of every menu item, black windows and white frames.

### Record (sunburst guitar, liner notes)
- **Sunburst** (`record-burst-1` amber core → `record-burst-2` burnt orange → `record-burst-3` dark rim) over wood grain; the burst centre moves per section so text sits either on the dark rim (cream text) or the amber core (ink text).
- **Pickguard Cream** (`record-guard`) and **Liner Paper** (`record-paper`, with paper grain) carry the reading sections.
- **Lacquer Ink** (`record-ink`, `record-ink-2`): text, the ink button, the footer. **Rust** (`record-rust`): small pill labels. **Cream** (`record-cream`): text and outline buttons on wood.

### Mountain (piste map)
- **Signage Navy** (`mountain-ink`, `mountain-ink-2`): header bar, footer, "ride" button, map linework.
- **Sky** (`mountain-sky-deep` → `mountain-sky` → white): the first-viewport gradient over painted snow relief.
- **Sign Yellow** (`mountain-sign`): the book button, lift cabin windows, flags, selection, focus on navy.
- **Run grades**: `mountain-green`, `mountain-blue`, `mountain-red`, `mountain-black`, used only to grade runs (chapters) and in the legend.
- **Body** (`mountain-body`, `mountain-muted`): text on white with a faint contour-line texture.

### Named Rules
**The Closed Palette Rule.** A lens uses only its own palette. Never borrow a colour, texture or shadow across lenses; the switch is meant to feel like changing worlds.

**The Grade Means Something Rule.** Grading colours (belt ranks, tape colours, run grades) encode a chapter's place in the story. Never use them as decoration.

## Typography

Each lens carries its own pairing; all faces are self-hosted OFL files with latin and latin-ext subsets, except Bowlby One (latin only).

### Belt
**Display:** Archivo (variable, weight 100-900, declared width 62-125%), uppercase, weight 900, `font-stretch` 66-80%. **Body:** Zen Kaku Gothic New 400/700. **Romanian:** Zen Kaku Gothic New has no ă ș ț, so `.lens-belt:lang(ro)` switches body text to Archivo; words never mix two faces.
- **Display** (`belt-display`): the hero headline on the gi panel.
- **Headline** (`belt-headline`): section titles on the mat, max 16ch.
- **Title**: "Still a green belt. Still showing up." at `clamp(2rem, 1.1rem + 2.2vw, 2.875rem)`, 900, uppercase.
- **Body** (`belt-body`): lede max 64ch, intros max 52ch.
- **Label** (`belt-label`): buttons, belt labels (0.9375rem, 800, 0.06em), language keys; uppercase.

### Topo
**Display:** Barlow Condensed 500/700/800, uppercase. **Body:** Barlow 400/600 with tabular numerals. The headline steps to `--why-scale: 0.88` when `why` is longer than 80 characters (from 1280px).

### Program
**Everything:** VT323 at one weight (400) with `font-synthesis: none`; there is no bold in text mode. Base size 1.375rem, 1.5rem from 900px, 1.625rem from 1700px. Hierarchy comes from colour (yellow output, white text, grey bars) and window chrome, never weight. A `why--long` variant shrinks the headline for longer languages.

### Record
**Display:** Bowlby One 400 for English and French; it has no ă ș ț, so `html[lang='ro']` swaps the whole display role to Rammetto One (`record-display-ro`) and opens the leading to 1.16 for stacked diacritics. Never faux-bolded (`font-synthesis: none`). French display leading is 1.04. **Body:** Karla (variable) with lining numerals.

### Mountain
**Display:** Big Shoulders Display 800/900, uppercase, signage-like. **Body:** Work Sans (variable). The headline scales with a `--fit` factor computed from `why` length (`74 / length`, clamped 0.74-1). Romanian and French open display leading from 0.9 to 1.04 for accents and the comma below Ș Ț.

### Named Rules
**The One Face Per Word Rule.** If a face lacks a language's glyphs, the whole role switches face for that language (`:lang(ro)` or `html[lang='ro']`). Never let the browser fall back glyph by glyph.

**The Romanian Proof Rule.** Every display face is checked against ă â î ș ț before it ships. Faces known to fail: Zen Kaku Gothic New, Bowlby One.

## Layout

**Shared.** `base.css` is the only shared floor: border-box, zeroed margins, smooth scroll (auto under reduced motion), skip link, `.visually-hidden`. Each lens owns its grid, container and rhythm: belt `.wrap` max 1320px (bands 1440px) with `belt-page` gutters; topo max 1320px with `topo-pad`; program fluid windows with `program-pad`; record `.wrap` max 76rem with `record-gutter`; mountain max 1600px (footer 1240px) with `mountain-pad`. Section rhythm is fluid clamps throughout (belt sections `clamp(64px, 8vw, 120px)`, topo guidebook gap `clamp(48px, 7vw, 96px)`).

**First viewport and the dock.** Every hero is sized to leave its bottom edge clear of the dock: belt hero `min-height: calc(100svh - 72px)` with 104px bottom padding; topo's drawing sits above "the dock's 92px"; program's F-key bar sits right above "the dock's 104px strip" on tall screens (≥1100 × 880) and waits just below the fold on short ones. Every footer reserves at least 112px.

**Responsive behaviour by lens.**
- **Belt** (1180, 1023, 760): the band's nav drops to a second row at 1180; the hero stacks panel over rank at 1023; at 760 the hero belt becomes an edge-to-edge 30px strip with its rank labels as a legend below it.
- **Topo** (1279, 1119, 760, 560): the hero splits into wall plus route list side by side above 1279, stacks below; at 1119 the section nav wraps onto its own row (every link stays visible, no horizontal scroll) and the sticky sector topo hides; at 760 the wall card stacks over the drawing.
- **Program** (640, 760, 1100, 1400): the menu bar is sticky from 640; below 1400 the section menu collapses to a `Menu` pulldown (native `details`, Escape closes and returns focus); windows go two-column at 760 and take the IDE arrangement (source and VR windows over output and run) at 1100.
- **Record** (1240, 960, 760, 420): below 1240 the hero stacks and the pickguard centres (max 44rem) while the burst core moves behind it; side B plays sticky beside side A only at ≥960 × 820.
- **Mountain** (760, 1200, 1280): the signage bar goes from three rows to two at 760 and one at 1280; the piste map sits beside the text on wide screens.

**The dock on phones.** At ≤520px the dock caption drops its label and keeps the current lens name (max 8.5rem); at ≤340px the caption disappears. Icon targets stay 44px.

## Elevation & Depth

Depth is material, not a shared shadow scale: each lens uses the shadows its world physically has.

### Shadow Vocabulary
- **Belt, cloth on mat** (`0 24px 48px -20px rgb(6 18 40 / 0.7), 0 3px 8px rgb(6 18 40 / 0.22)`): gi panels lying on the tatami; belt pieces cast `0 12px 16px -8px`; the knot uses a drop-shadow filter.
- **Topo, card on rock** (`0 14px 30px -8px rgb(28 30 29 / 0.3)`): the headline card over the drawing; otherwise flat line art and rules.
- **Program, character-cell shadow** (`10px 10px 0 rgb(0 0 0 / 0.55)`, 16px from 900px; button `1ch 0.32em 0` black): the hard offset block shadow Turbo Pascal draws under windows. Native to text mode and to this lens only.
- **Record, lacquer and print** (ink button `0 12px 24px -10px rgb(30 10 2 / 0.6)`, headline text-shadow `0 6px 24px rgb(40 15 4 / 0.45)`): soft warm shadows on the guitar body.
- **Mountain, signage** (book button `0 10px 22px rgb(20 32 45 / 0.32)`, deepening on hover): otherwise flat print.

### Named Rules
**The Native Shadow Rule.** Hard offset shadows belong to program alone, because DOS draws them. Every other lens uses soft, diffuse shadows from its own light.

## Shapes

- **Belt:** softly squared cloth. Gi panels 6px with a 3px dashed hem inset 9px; buttons and language keys 4px; rank swatches and tags 2px with stitched rows.
- **Topo:** square print. Buttons and cards have no radius; route numbers are 34px (46px large) circles with a 2.5px ink ring, dashed for the project; 3px ink rules; the dock is 3px.
- **Program:** zero radius everywhere. Windows have a 6px `double` frame inset from the edge and a title in the frame; the dock frame is black.
- **Record:** curves of a guitar body. Pill buttons and labels (999px), a pickguard outline, a bound bottom edge (`Binding`), double rules (3px double) in liner notes.
- **Mountain:** sign plates. Buttons 4px, language keys 3px, the dock 6px; trail-map paths with round caps and joins.

## Components

### Lens Dock (shared, `src/components/LensDock.astro`)
The one element that is the same in every world.
- **Placement:** fixed, bottom centre (`bottom: max(16px, env(safe-area-inset-bottom))`), `z-index: 60`, hidden in print.
- **Persistence:** `transition:persist` keyed `lens-dock-<lang>`, so links and labels follow the language while the dock survives lens switches. It re-syncs `aria-current` and its caption on `astro:page-load`.
- **Structure:** a caption ("See my story as" plus the current lens name) and five 44px icon links with drawn 24px stroke icons (1.75 stroke, round caps); a sliding indicator translates by `--_i × 44px` (520ms, shared easing). Lens names appear as tooltips on hover and focus; on touch they are visually hidden.
- **Skin API:** themes set `--dock-bg`, `--dock-fg`, `--dock-muted`, `--dock-accent`, `--dock-accent-fg`, `--dock-border`, `--dock-radius`, `--dock-font`, `--dock-shadow`, optionally `--dock-label-size` and `--dock-current-size`, on `html[data-lens='<id>']`. Colours, radius and shadow transition over 450ms during a switch. Shipped skins: belt yellow band with ink indicator and 6px radius; topo ink with yellow indicator and 3px; program grey with green indicator, square, VT323 at larger sizes and a character-cell shadow; record lacquer with amber indicator, pill, Karla; mountain navy with sign-yellow indicator, 6px, Work Sans.
- **Keys and hint:** number keys 1-5 switch lenses (`aria-keyshortcuts`, ignored with modifiers or in editable fields). On a first visit, after 4s, the icons rise once in a wave (900ms, 80ms stagger); stored in `localStorage` (`lens-dock-seen`), skipped under reduced motion.

### Language Switch (shared, `src/components/LangSwitch.astro`)
Unstyled EN · RO · FR links that keep the current lens (`hreflang`, `lang`, `aria-current='true'`). Every lens styles it in its header as world-native keys: belt ink-outlined keys on the yellow band; program menu items; record pills; mountain outlined sign plates that fill sign-yellow when current.

### Buttons
Every lens has one primary button for booking (`transition:name="book"` in the hero) and a secondary action. Belt: ink block on gi, uppercase Archivo, 52px, hover to mat-deep; ghost is an inset 2px ink outline. Topo: square ink block, uppercase Barlow Condensed, a drawn arrow that nudges 3px on hover, hover to blue. Program: green block with its hotkey cap (F9) and a black character-cell shadow. Record: ink pill with an arrow and cream outline pill on wood. Mountain: sign-yellow plate that turns white and lifts 1px on hover; navy "ride" button with a chevron.

### The Belt lens (default)
- **World:** a judo dojo seen from above: blue competition mat with tatami seams, yellow safety band as header and footer, red-and-yellow boundary strips between sections, gi cotton panels carrying the text.
- **Signature:** the career as a stitched belt across the foot of the first viewport, one piece per rank group, wider with more chapters, knotted (`Knot.astro`) at the rank worn now, with dashed "not yet" future ranks fading out. "Still a green belt. Still showing up." sits beside the headline panel. The story section lays the belt down the mat rank by rank; a looped belt (`LoopBelt.astro`) recurs.
- **Motion moment:** the belt is pulled across the mat (clip-path reveal, 1000ms, 110ms stagger per piece) and the knot tightens (scale 0.86 → 1, rotate −5° → 0, 800ms at 560ms). Only under `prefers-reduced-motion: no-preference`.

### The Topo lens
- **World:** a bouldering guidebook page: line-drawn boulder with hatching and pockets (`Boulder.astro`), coloured tape routes, a graded route list, a problem note, sectors and an approach box below the fold.
- **Signature:** one route per chapter on a single drawn boulder, graded from V0 up to the red dashed project still being worked; numbered tape circles link list and drawing.
- **Motion moment:** route highlighting. Hovering or focusing a route row or drawn route lifts it (tape thickens, others fade, 180-220ms); while route descriptions are read, the small sector topo follows the route in view (IntersectionObserver, `rootMargin: -35% 0 -55% 0`).

### The Program lens ("From Pascal to VR")
- **World:** a Turbo Pascal IDE session in 80-column text mode: blue desktop with scanlines, grey menu and status bars, double-line windows titled like files, an F-key bar.
- **Signature:** the career as a Pascal listing (`program AndreiPopa; begin … end.`), one procedure call per chapter with its period as a comment, the current call highlighted; a VR window (`HomeportGrid`) carries the approved Pascal-to-VR line; F-keys (F1-F6, F9 for booking) label the sections. The footer prints `end.`
- **Motion moment:** the output cursor blinks four times (1.06s steps, under five seconds) and rests. None under reduced motion.

### The Record lens ("Two sides")
- **World:** a sunburst guitar body and an LP: wood-grain lacquer, a cream pickguard with screws and a jack plate, liner-note paper, credits, a lyric sheet, a discography, a hidden track, a back cover.
- **Signature:** the story as a tracklist in two sides (the engineer, the founder) on the pickguard, with a small vinyl disc beside the track now playing and a hidden track for "Still a green belt".
- **Motion moment:** the disc beside the current track spins twice on load (1.8s × 2) and keeps spinning while the now-playing row is hovered. None under reduced motion.

### The Mountain lens (piste map)
- **World:** an alpine resort trail map: navy signage bar, sky-to-snow gradient, painted relief, runs graded green, blue, red and black, lift lines with pylons and cabins, flags and pins, a map legend.
- **Signature:** the piste map (`PisteMap.astro`, geometry in `geometry.ts`): chapters as graded runs, lifts as the moments Andrei chose a harder line, the summit as the people around; the legend explains the grades.
- **Motion moment:** a lift cabin rides up its cable once (2.6s from 0.35s); hovering a stop label lifts its line out of the map. None under reduced motion.

## Do's and Don'ts

### Do:
- **Do** render every fact from `story`; put world labels (grades, F-keys, "Side A", legends) in `src/themes/<lens>/copy.ts` with `en`, `ro` and `fr` entries.
- **Do** keep exactly one `transition:name="why"` on the headline and one `transition:name="book"` on the hero booking action in every lens.
- **Do** skin the dock only through the `--dock-*` properties on `html[data-lens='<id>']`; keep its shape, slot size and place.
- **Do** reserve at least 112px below the last footer line, and size each hero so its bottom edge clears the dock.
- **Do** give each lens one authored motion moment on the shared easing `cubic-bezier(0.16, 1, 0.3, 1)`, gated by `prefers-reduced-motion`.
- **Do** switch a whole type role per language when a face lacks Romanian glyphs (belt body to Archivo; record display to Rammetto One).
- **Do** derive every count (ranks, routes, tracks, runs) from `story.chapters`.
- **Do** keep internal links with a trailing slash and build them with `lensPath()`.

### Don't:
- **Don't** name any client except UAB, Fiansystem, Kopplr and Snyk (plus Andrei's own products: Squad4.Digital, Jobpedia.AI, Tirage); others appear only as their approved descriptions, never in code comments either. This repo is public.
- **Don't** put money on the site: no rates, prices, contract values or client numbers.
- **Don't** invent facts, dates, numbers, quotes, photos or testimonials to fill a layout; gaps stay open.
- **Don't** publish French copy as reviewed (`reviewed: true`) until a native speaker has checked it; until then French pages stay `noindex`.
- **Don't** borrow a colour, face, shadow or texture from another lens.
- **Don't** add a second lens switcher inside a theme; the dock is the only one.
- **Don't** use grading colours as decoration.
- **Don't** set Bowlby One or Zen Kaku Gothic New on Romanian text.
