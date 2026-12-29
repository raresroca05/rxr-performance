# RXR Performance — Automotive Tuning Services Website

Promotional website for automotive ECU tuning, car coding, and diagnostic services. Static HTML/CSS/JS site, **one page** (since 2026-10-20), with a dynamic vehicle database for performance lookup.

**Domain**: rxr-performance.ro
**Repo**: github.com/raresroca05/rxr-performance
**Hosting**: GitHub Pages

## Tech Stack

| Layer          | Technology                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| HTML           | HTML5 (semantic, Schema.org structured data), inline SVG sprite: the mark `rxr`, the hand X `hx`, the tick `tk`, icons `i-…` (`<symbol>` + `<use>`) |
| CSS            | Custom CSS only, one file `assets/css/main.css` (tokens in `:root`). No framework.                         |
| JavaScript     | Vanilla ES6+ (IIFE modules), all `defer`                                                                   |
| Fonts          | Served from the site: `assets/fonts/plus-jakarta-sans.woff` (one variable file, weight 200-800, with the Romanian letters) plus its OFL licence, `@font-face` at the top of `main.css`, preloaded on all 3 pages. Plus Jakarta Sans for all text since the rebrand (owner, 2026-12-28). |
| Tag management | Google Tag Manager (GTM-TTF724N7) — sole tracking install; GA/Ads managed in-container, nothing hardcoded |
| Instagram feed | Behold.so JSON feed                                                                                       |
| Cookie consent | CookieYes (Consent Mode v2) — loaded via GTM, key `57bb99c7…a303e0`                                       |
| Build          | None — static files, no npm                                                                               |

**No backend, no database, no package.json.** Pure static site.

## Project Structure

```
/
├── index.html                # The whole site: hero, Lucrari, Calculator, Preturi, Cum lucrez,
│                             # Recenzii, Intrebari, Contact
├── servicii.html             # Redirect -> ./#servicii (maps #tuning/#codari-bmw/#diagnoza/#alte-servicii)
├── preturi.html              # Redirect -> ./#preturi
├── galerie.html              # Redirect -> ./#proiecte
├── despre-noi.html           # Redirect -> ./#despre
├── contact.html              # Redirect -> ./#contact
├── confidentialitate.html    # Privacy policy (same header/footer shell)
├── 404.html                  # Custom 404 (absolute /assets paths, served at any depth)
├── favicon.svg · favicon-48.png          # the pen X on paper (browser tab)
├── apple-touch-icon.png · icon-192.png · icon-512.png   # the mark on paper (phones, manifest)
├── og-image.png              # share picture, 1800x945, made from the first screen
├── manifest.json · sitemap.xml · robots.txt · CNAME · README.md · CLAUDE.md
├── data/vehicles/*.json      # verified engine specs with source URLs (source of truth for the calculator)
├── tools/build-vehicle-db.py # builds assets/js/vehicle-database.js from data/vehicles
└── assets/
    ├── css/main.css          # Everything: tokens, buttons, header, hero, section rows, projects,
    │                         # calculator, prices, steps, job sheet, reviews, FAQ, contact, footer, action bar
    ├── fonts/                # Plus Jakarta Sans (one variable file) + its OFL licence
    ├── img/                  # hero-bmw-530d.jpg, the photo of the first screen (no plate in view)
    └── js/
        ├── main.js           # Calculator; loads vehicle-database.js only when #calculator is near.
        │                     # Also the phone tile picker (.pick) and the picked car that follows
        │                     # the visitor (bar line, Contact message)
        ├── vehicle-database.js # generated from data/vehicles/*.json (6,974 engines, 30 brands)
        ├── site.js           # Active section in .nav; hides the mobile .action-bar while a
        │                     # [data-main-cta] row is on screen; adds the car typed in the hero box
        │                     # to the WhatsApp message
        ├── instagram.js      # Behold feed -> [data-ig-grid] cards, fetched when the grid is near
        ├── reviews.js        # Google Places reviews loader (not set up; the 3 real reviews in the HTML show)
        ├── gtm.js            # Google Tag Manager loader
        └── utils.js          # window.RXR: trackEvent, trackConversion, whatsappUrl, phone/WhatsApp click tracking,
                              # the Google ad mark
```

The redirect pages keep `location.search` (so `?gclid=` from ads survives) and fall back to a `meta refresh`. Ads should still point straight at `https://rxr-performance.ro/`.

## Design (one page since 2026-10-20, paper and ink since the rebrand of 2026-12-28)

- **Why**: marketing said the first month with WhatsApp converted best, and the owner asked for a single landing page where the work and the contact are one tap away (2026-10-20). The page then changed its look three times in two months (blue, graphite on 2026-11-16, a tuning heat map on 2026-12-08). On 2026-12-28 the owner started a full rebrand: the name stays RXR, the shop speaks in his own voice and first name, and he picked the direction called "Semnat" (signed) himself. The identity rules, the mark's source files and the approved drawings are kept outside this repo, with the owner's brand files. This section is what the site must keep.
- **The idea**: the page is a job sheet. Paper, ink and a blue pen. Black and grey are what is printed. Pen blue is only what Rares writes, signs or answers: the X in the mark, the hand X and the ticks, the figures on the slip and on the job sheet, what a visitor types or picks, links, and the WhatsApp button. Blue is never decoration, and WhatsApp is not green any more.
- **Voice** (owner, 2026-12-28): first person singular ("eu", "la mine"), "tu" to the visitor, signed "Rares". Never "noi", never the polite plural. The line "Îți răspund eu, Rares." is retired (owner, 2026-12-29: it read like a robot): it is not a tagline and it is on no page. The same day he asked for words that sound like a person talking: no slogan pairs ("X reale, Y reale"), no ad phrases ("fără surprize", "fără riscuri", "100% reversibil"), plain verbs. Who writes the software file is not said: "se rescrie softul", never "rescriu softul".
- **Romanian with diacritics** (owner, 2026-12-28): every word a visitor reads has its diacritics, ș and ț with a comma below (never the cedilla letters), and „ ” around quoted words. Two things stay without diacritics on purpose. The ready WhatsApp messages (the `?text=` of every `wa.me` link and the message `main.js` builds) start with "Buna! ", because `utils.js` looks for exactly that start to add the Google ad mark. The three reviews are quoted as their authors wrote them.
- **The three promises**, word for word (owner, 2026-12-28): „Diagnoză înainte de lucrare”, „Fișierul original al mașinii e păstrat la mine”, „Mașina poate reveni oricând la softul de fabrică”. They are on the job sheet in Cum lucrez, and the footer says the last two in one sentence. Do not reword them and do not add a fourth.
- **Estimat or măsurat**: every figure for after the work carries one of the two words. "Estimat" is worked out for that kind of engine; "măsurat" is read on a dyno with that car. No measured figure is on the site today. The slip and the job sheet show the BMW 530d G30: 265 CP and 620 Nm from the factory, 310–320 CP estimat (owner, 2026-12-29).
- **Type**: one font, Plus Jakarta Sans (owner, 2026-12-28), a variable font, weight 200 to 800. Headings are 800. The font's spaces between words are tight, so large and typed text opens `word-spacing` a little. No all-caps labels, no small label above a heading (the last one, "Legal" on the privacy page, went on 2026-12-29), no serif or mono accent.
- **The mark**: `<symbol id="rxr">`, two printed R with a pen X between them, and the word "Performance" beside it in the header and footer. Never under 16 px tall on screen. The X alone (`#hx`) is the small form: the favicon, the sign line, the 404 page. `#tk` is the tick used in lists.
- **Section order** (owner, 2026-12-28, the approved drawing; it replaced marketing's order of 2026-10-23, where prices came after the reviews): hero, Lucrări (`#proiecte`), Calculator, Prețuri (`#servicii`; its H2 carries `id="preturi"`), Cum lucrez (`#despre`), Recenzii, Întrebări (`#intrebari`), Contact. One paper background for all of them; a thin rule splits the sections, not a change of colour.
- **A section is a row**: `.section > .container > .row`, with `.row__head` (the H2 and a short lead) and `.row__body`. From 900px the head sits in a left column and stays in view while its body scrolls. A new section copies this shape.
- **Hero** (owner approved the drawing on 2026-12-28): a line above the H1 ("Atelier în Cluj-Napoca, doar cu programare."), the H1 in one line ("Chip tuning în Cluj."; its second line, "Îți răspund eu, Rares.", was taken out on 2026-12-29 at the owner's word), one lead sentence, then one box: "Ce mașină ai?", a text field and the button "Scrie-mi pe WhatsApp". What the visitor types (80 characters at most) is added to the end of the ready message by `initHeroAsk` in `site.js`, through `RXR.whatsappUrl`; it is not stored or sent anywhere else. Under the box, one proof line ("Nota 5,0 pe Google. Luni–vineri, 9–18."). Beside it (under it on phones) the photo `assets/img/hero-bmw-530d.jpg` with a slip pinned on it: the car, the job, the factory figure, the estimated one and a sign line with "Rares". No phone button in the hero (the header and the bottom bar have it) and no price.
- **A calm hero** stays the rule (owner, 2026-12-08): no boxes, badges or strips of numbers; a new fact goes elsewhere on the page.
- **Header**: the mark, four links on wide screens (Lucrări, Calculator, Prețuri, Întrebări) and one "Sună acum" link. No WhatsApp button in the header, and no strip of section links under it on phones any more (`site.js` still looks for `.crumbs` and finds none).
- **Buttons**: call buttons are ink, WhatsApp buttons are pen blue, corners 4px. Every call button and link reads "Sună acum" (marketing, 2026-10-29, written "Suna acum" until the rebrand); the phone number is not shown as text (owner, 2026-10-23). A price row has one icon-only WhatsApp link with an `sr-only` label.
- **Mobile action bar** (`.action-bar`, under 900px): "Sună acum" + "WhatsApp", two equal columns. It slides away while a `[data-main-cta]` row (the hero box, the calculator result, the Contact buttons) is on screen, so the same buttons are never shown twice. Its first child is an empty hidden line, `<p class="action-bar__car" hidden>`, on all three pages (the shell must match); only the calculator fills it.
- **Prices** (`ul.prices`): one row per service, its name and one sentence on the left, "de la … RON" on the right, the WhatsApp icon last. Seven rows: the pack, motor, cutie automată, codări BMW, diagnoză, test pe dyno, altceva la cerere. Under them `ul.pay` (four ticks on the price and the payment) and one line with the makes. Keep a row to one sentence; no expanding blocks.
- **Cum lucrez**: four steps (`ol.steps`: Vorbim, Diagnoză, Lucrarea, Proba și foaia) and the job sheet (`.sheet`), filled in as an example, with a line under it that says so. The job sheet is the picture of the promise: it is not a list of benefits, and it is never shown as a real customer's sheet.
- **Calculator**: the same four `<select>`s as before. Under 700px they show as one question per screen with big tiles (`.pick`): "Pasul 1 din 4", a four-part progress line, a back button, and a search box when a list has more than 12 entries. Brands start with the seven in `POPULAR_BRANDS` in `main.js` plus a "Toate (30)" tile. The tiles only set the four selects and fire `change`, so the lookup, the result and `vehicle_lookup` are untouched. **Off switch**: remove `data-picker` from `<div class="calc" data-picker>` and the dropdowns are back on every width. If the car data fails to load, the dropdowns show with "Calculatorul nu s-a încărcat". The result is two lines of figures (`.nums`: the factory ones, then "După Stage 1, estimat" in pen blue) and a legend (`.ticks`) that says what Estimat and Măsurat mean.
- **The picked car follows the visitor**: after a result, the bottom bar shows one line above its buttons (the car and "… CP estimat", via `.has-car` on `<html>`, which also makes room for the taller bar), and the bar's WhatsApp button and the Contact one (`#contact-wa`) send the calculator's message. A WhatsApp button carries the car only where the page shows the car next to it. Changing a dropdown or a tile puts everything back.
- **Lucrări** (`.projects`): six Instagram posts, a row that swipes sideways on phones with a `.swipe-hint`, three columns from 700px.
- **Gone with the rebrand** (2026-12-29): the heat scale and the torque-map card, the section labels with a coloured square, dark and light sections taking turns, the "De ce RXR" tiles, the good-news box in the calculator result, the message preview and the four ready questions in Contact (`utils.js` still has `initWhatsappPreviews`; nothing on the page uses it), the reviews count line, and the old font files. Do not bring one back without the owner asking.
- **Files can be out of step for 10 minutes after a push** (GitHub Pages lets a browser keep a file that long, and only the stylesheet has `?v=`). New page pieces that scripts fill are therefore written in the HTML (the bar line, the picker), and a script never calls a helper that only a newer copy of another script has.
- **No reveal animations, no grain, no ticker**: content is visible without JS. Only motion: skeleton shimmer, small hovers, the bar sliding, smooth scroll (all off under reduced motion).
- **Mobile first (90% of traffic)**: `viewport-fit=cover`, safe-area padding on the bar, 16px form text, buttons `white-space: nowrap`, no horizontal scroll at 360px.
- **Tap areas (owner, 2026-11-18)**: the tap size is one token, `--tap: 44px`. On phones no link or button is under 44 px tall; the main buttons are 54px.
- **Room to read (owner, 2026-12-09)**: spacing comes from tokens in `:root`: `--section-y` (52px on phones, up to 104px), `--row-y` 28px, `--gutter` 20px, body line height `--read` 1.6. A new gap uses one of them.
- **Fewer choices (owner, 2026-12-09, after lawsofux.com/hicks-law)**: the more choices on a screen, the longer people take to pick one. One main action per section; a price row has one button; the social links are text links in the footer only.
- **Speed**: the hero has one picture (62 KB, 880x1100, loaded first). The font is one 78 KB file. Instagram JSON is fetched when the grid is within 800px; images use Behold `srcset` (400/700/1000w) with `loading="lazy"`. The 786 KB vehicle database loads only when the calculator is within 600px, or on the first tap or focus inside it.
- **Nearby counties (marketing, 2026-10-29; owner, 2026-12-08 and 2026-12-28)**: the H1 named "toata Transilvania" until the rebrand; it now names Cluj. The other counties are in the FAQ answer "Nu sunt din Cluj. Se poate?" (Sibiu, Bistrița, Alba, Mureș, Sălaj, Satu Mare) and in the JSON-LD `areaServed` (seven counties with Cluj). The ads run in three of them since 2026-12-27; the seven stay as the area served. Do not write "toată România". Cluj-Napoca stays in the title, meta description, JSON-LD and Contact for local SEO.
- **Words that match the ads (owner, 2026-11-19)**: Google Ads rated the landing page "below average" on 19 of 20 keywords while speed tested fine, so the words people search were added, and they stayed through the rebrand: the prices H2 is "Prețuri la chip tuning și codări." (until 2026-12-29 "Chip tuning la prețuri clare, fără surprize."), the paragraph in Cum lucrez says "Fac doar soft tuning auto" (it started "Soft tuning auto, fără riscuri", and was an H2 before that), and the FAQ explains Stage 1, its other names (chip tuning, soft tuning auto, tuning ECU, remapare ECU, remapare auto), resoftare, the cars and the guarantee. The rebrand changed many words at once, by the owner's choice: after it goes live, watch the landing-page rating in Google Ads and the Search Console numbers before any other change of words, then change one thing at a time. On 2026-12-29, the day it went live, the owner asked for the tagline out and for sentences that sound like a person: every searched word above stayed on the page, only the sentences around them changed.
- **Words from Search Console (owner, 2026-12-11)**: on 8 Dec (last 28 days) Search Console showed 46 free clicks from 851 showings at position 7, with "remapare auto" at about 15th place and "tuning auto cluj" at about 8th. Both phrases are on the page: the FAQ answer on the other names ends with "remapare auto", and the meta description starts "Chip tuning Stage 1 și tuning auto în Cluj-Napoca". "Stage 1 cluj" is about reviews, the Business Profile and links, not words: do not stuff it in.
- **"Resoftare" words** (owner, 2026-12-06): people also search "resoftare auto", "soft auto" and "soft mașină". One FAQ entry, "Faci și resoftare auto?", says they are other names for chip tuning, that is Stage 1.
- **Work guarantee** has no time limit (owner confirmed 2026-11-19). It is written in the FAQ entry "Lucrarea are garanție?"; the ads promise it too. Nothing beyond "lucrarea pe software are garanție, fără limită de timp" was confirmed, so do not write terms.
- **Years of experience** stay off the site (owner, 2026-11-19). Do not add a number of years.
- **Stage 2 and Stage 3** (owner, 2026-11-27): the owner does them, price on request. One FAQ entry, "Faci și Stage 2 sau Stage 3?", says so. Nothing was confirmed about what Stage 3 includes or about fitting parts, so do not write more than that, and no price.
- **No downpipe on the page** (owner, 2026-12-08): the Stage 2 answer names only a sport air filter and an exhaust, like the ads. Do not write "downpipe" on a page.
- **Dyno test, an extra** (owner, 2026-12-27): RXR has no dyno of its own. The test is an extra, by appointment, on another shop's dyno in Cluj-Napoca, 500 RON an hour. It is in the price row `#dyno`, in the FAQ entry "Faci și test pe dyno?" and in the calculator's legend; the Google Business service has the same price. Never write that RXR owns a dyno, and do not name the other shop: it does tuning too.
- **By appointment only** (owner, 2026-12-06; days and hours changed by the owner on 2026-12-27): Monday to Friday, 9:00 to 18:00, closed Saturday and Sunday. The line above the H1 says "doar cu programare", the proof line and the Program row in Contact give the days and hours, and the FAQ entry "Cum fac o programare?" says it in full. `openingHoursSpecification` stays out of the JSON-LD, because Google asks shops that work only by appointment not to list opening hours. If the hours change, change them on the site, in the Google Business description, in WhatsApp Business and in the ad schedule.
- **"Peste 160 de clienți"** is real (owner confirmed 2026-10-29). It sits in the lead of Recenzii.
- **Real reviews only** (owner, 2026-12-07): the three reviews are real Google reviews (Razvan V., Dancu C., Maxx 55), each whole and as written, with "recenzie Google" after the name. Never put an example or invented review on the page: EU consumer rules ban fake reviews shown as real. The lead shows the Google score ("Nota 5,0"); the count of reviews is not on the page any more, so nothing has to be updated by hand when it changes.
- **"Peste 2.500 de mașini în calculator"** is the number the owner wants shown (2026-10-07); the database has 6,974 entries, so the claim is true. It sits in the Calculator lead. Do not change it unless the owner asks.
- **One power figure, "până la +28%"** (owner, 2026-12-08): the pack row in Prețuri and the JSON-LD say "până la +28%", marked "(estimat)". It is the calculator's top estimate (diesel turbo up to 120 CP, see "Calculator algorithm") and the figure in the Stage 1 ads. Torque tops out at +25%, so the figure is for power only. Do not write +30% or 15-30%.
- **A calculator figure is always called an estimate** (2026-12-28): the result's ready WhatsApp message says "Calculatorul estimeaza X CP si Y Nm". Measured figures come only from the dyno test. Do not write "cifre exacte", or a calculator figure without "estimat" near it.

## Key Patterns

- **IIFE pattern** — all JS files use Immediately Invoked Function Expressions
- **RXR namespace** — global `window.RXR` object for shared utilities
- **Romanian UI** — all content in Romanian, with diacritics, comma-below ș and ț (owner, 2026-12-28; none until the rebrand). The ready WhatsApp messages and the three reviews are the two exceptions, see Design.
- **No build step** — edit HTML/CSS/JS directly, deploy static files
- **Commit author**: `Rares Roca <contact@rxr-performance.ro>`
- **Shared shell** (header, footer, action bar, sprite, the `main.css?v=` link) is duplicated in `index.html`, `confidentialitate.html` and `404.html` — keep them in sync. On other pages the links point to `index.html#…` (`/#…` on 404). The sprite is trimmed per page: a new `<use href="#…">` needs its `<symbol>` on that page.
- **Tracking aliases (keep!)**: every `tel:` link carries `btn-cta`; every `wa.me` link (buttons and the icon links in the price rows) carries `btn-cta-wa no-swap` AND sits inside `<span class="wa-wrap no-swap">…</span>` (`.wa-wrap` is `display: contents`, so it adds no box). The GTM triggers match the link URL (contains `wa.me` or `tel:`), not these classes (container read 2026-11-23). The wrapper was added because WhatConverts skipped the children of a `no-swap` element but still rewrote that element's own `href` (seen live 2026-10-23). WhatConverts no longer runs (2026-11-26), so the wrapper guards nothing now; it stays because it adds no box and costs nothing. The index page has 11 WhatsApp links and 5 call links.
- `.hidden` and `[hidden]` are `display:none !important` (calculator result relies on this)

## Color Theme (paper and ink, 2026-12-28)

```
--paper:   #F5F1E8   (the page, the profile picture, theme-color)
--sheet:   #FFFDF7   (the slip, the job sheet, the text field, text on buttons)
--ink:     #14171F   (text, the printed R of the mark, call buttons)
--soft:    #5B574D   (second-rank text)
--pen:     #2438C7   (what Rares writes, signs or answers; links; the WhatsApp button; hover #1B2CA3)
--rule:    #D9D1C0   (thin lines between sections and rows)
--writing: #A9A08B   (the line you write on: sign lines, form lines)
```

All defined once in `assets/css/main.css` `:root`. The older names (`--bg`, `--text`, `--text-2`, `--line`, `--call`, `--wa`, `--focus`) point at these seven, so there is one set of colours and no light or dark variant. Contrast, computed on 2026-12-29: ink on paper 15.9:1, soft on paper 6.4:1, pen on paper 7.6:1, button text on pen 8.4:1 and on ink 17.6:1. `theme-color` on the three pages, the manifest and the five redirect pages use `#F5F1E8`.

## Pricing (updated 2026-10-20)

All "de la", set from a market check of Romanian tuning shops (2026-10-20): Pack Stage 1 motor și cutie automată 1.750 RON (the row says "Economisești 250 de lei" against 1.250 + 750) · Stage 1 motor 1.250 RON · Stage 1 cutie automată 750 RON · Codări BMW 150 RON · Diagnoză 150 RON, free with a tuning job · Test pe dyno 500 RON pe oră (owner, 2026-12-27) · Altceva la cerere. Market then: Stage 1 mostly 1.300-1.800 RON, TCU 1.000-1.500 RON, diagnosis 100-150 RON, one BMW coding 50-150 RON. Lowered on 2026-10-29 (owner): pack 2.000 → 1.750, ECU 1.500 → 1.250, TCU 1.000 → 750 (pack kept at 1.750, so the saving dropped from 500 to 250 lei). The hero shows no price on purpose (owner, 2026-10-29: no price "in your face" on the first screen); prices live only in the rows of Prețuri. The meta, og and twitter descriptions say "De la 1.250 RON": keep them in sync with the rows.

## Vehicle Database (rebuilt 2026-10-20)

- **6,974 engine versions**, **30 brands**, **265 models**, model years 2000-2026, European-market versions only. Every row was read from a real spec page (mostly auto-data.net, checked against ultimatespecs / German Wikipedia / cars-data / maker pages); the source URL is kept per row.
- **Source of truth**: `data/vehicles/*.json` (one file per brand group, with `source` URLs). `assets/js/vehicle-database.js` is generated from them: `python3 tools/build-vehicle-db.py --write`. Never edit the generated file by hand; fix the JSON and rebuild.
- Source row: `{brand, model, generation, facelift, genStart, genEnd, engine, displacement, fuel (diesel|benzina), induction (turbo|atmosferic), hybrid (null|mild|plug-in), ps, nm, engStart, engEnd, source}`.
- Generated record: `{brand, model, generation: "F30 LCI (2015-2019)", engine: "320d 2.0 190 CP", stockHP, stockNm, stage1HP, stage1Nm, na?}`. `stockHP` holds metric PS (CP).
- Romanian naming: Opel (not Vauxhall), Mercedes-Benz, BMW "Seria 3", Mercedes "Clasa C"; BMW facelift = "LCI", others "facelift"; bare roman numerals get the model name ("308 II").
- Left out on purpose: electric cars, full hybrids (Toyota HSD etc.), LPG/CNG-only versions, versions not sold in the EU (US/China/Turkey specs, the diesel Logan III/Sandero III/Duster III/Jogger/Bigster), trucks, tractors, marine engines, exotics without OBD tuning.
- The build script rejects rows with impossible values (PS 40-900, Nm 60-1500, Nm/PS ratio by engine type, years) and merges rows that differ only by years.
- To update: add/fix rows in the right JSON with a source URL, run the build, bump `?v=` on the database URL in `main.js` (cache busting).

### Calculator algorithm (`main.js` + `tools/build-vehicle-db.py`)

Stock power and torque are the real figures. Stage 1 is an estimate by engine type, computed at build time:

```
Diesel turbo:  <=120 CP +28% CP / +25% Nm | 121-200 +24% / +20% | 201-300 +20% / +17% | >300 +15% / +13%
Petrol turbo:  <=130 CP +22% / +22%        | 131-250 +25% / +22% | 251-400 +18% / +16% | >400 +12% / +12%
Naturally aspirated petrol: +6% CP / +5% Nm (result shows a note that the gain is small)
Plug-in hybrid (system output): +10% / +10%
```

Generations are listed by start year, engines by power. The result's WhatsApp button (`#whatsapp-cta`) gets a prefilled message with the chosen car and the estimate; the bottom bar and the Contact button get the same message while a result is shown. The database loads lazily from `assets/js/vehicle-database.js?v=2026-10-20`.

## Analytics & Tracking

- **Google Tag Manager**: `GTM-TTF724N7` — the **only** tracking install in the code. Loader externalized to `assets/js/gtm.js`, imported in `<head>`; paired `<noscript>` iframe stays inline in `<body>`. Consent (CookieYes) and GA4/Ads tags live **inside** the GTM container.
- **No hardcoded GA4 / Google Ads / Facebook Pixel** — by explicit request (2026-07). Do not re-add `gtag.js` or `G-*`/`AW-*` snippets.
- **Consent Mode v2**: provided by CookieYes (loads before GTM).
- **Custom helpers**: `RXR.trackEvent()`, `RXR.trackConversion()` push to `window.dataLayer`. `initContactTracking()` fires `phone_click` on every `tel:` click and `whatsapp_click` on every `wa.me` click; wire both as GTM triggers.
- **One number-swap script runs via GTM** (since 2026-11-26): Google Ads call tracking (`gstatic.com/call-tracking`, tag "Google Ads - Website Calls"). WhatConverts (`176097.js`) ran next to it until the owner took the ads firm out of every product; its tag is paused since container version 12. While both ran they looked for the same number, and the first to swap it stopped the other from counting.
- **Google ad mark on WhatsApp messages** (owner, 2026-12-08): when the page address carries `gclid`, `gbraid` or `wbraid` (the names Google adds to an ad click), `utils.js` puts the fixed text "Am gasit RXR pe Google." right after "Buna! " in the ready message of every `wa.me` link on the page, and `RXR.whatsappUrl` does the same for the calculator button. Why: Google counts the tap, never the message that follows, so this lets the owner tell in his own WhatsApp inbox which messages came from a Google ad. Only the name is checked; its value is never read, stored or sent. No cookie, no storage, no request, no tag. The links in the HTML stay unmarked, and without those names every link is what the HTML says. A WhatsApp link added to the page later by a script must be built with `RXR.whatsappUrl`, or it stays unmarked. Anyone can share a link with `?gclid=x`, the mark is gone once the visitor moves to another page, and some browsers strip these names from the address, so the mark is a guide for the owner's count, not proof. The visitor sees the mark before sending and can delete it; the privacy page says so (section 2.1).

## SEO

- Schema.org `AutomotiveBusiness` (address, sameAs, offer catalog; no hours since 2026-12-06) + `BreadcrumbList` on index
- Open Graph + Twitter Card: `og-image.png` is 1800x945, the first screen as a picture (the mark, the H1, the lead, the photo with the slip), made on 2026-12-29 from a small page kept with the owner's brand files; if the H1, the photo or the slip changes, make it again. Title targets "Chip tuning Stage 1 Cluj-Napoca"; no keywords meta (search engines ignore it)
- Icons (2026-12-29): `favicon.svg` and `favicon-48.png` are the pen X on paper, because the whole mark would be under 16 px tall in a browser tab; `apple-touch-icon.png` (180), `icon-192.png` and `icon-512.png` (manifest) are the mark on paper, the same picture as the social profiles
- `hreflang="ro"` + geo-targeting Romania, canonical URLs
- `sitemap.xml`: index + confidentialitate only (old pages are redirects with canonical to `/`)
- `robots.txt` with sitemap reference + AI crawler blocks (GPTBot, ChatGPT-User, CCBot, anthropic-ai, Google-Extended)
- Custom `404.html`
- The TCU offer in the JSON-LD no longer says "eliminare limitari viteza" (2026-12-08): an ad reviewer can read it as removing speed limits, and nothing in the product facts backs it. Do not add it back.

## Security (meta tags; GitHub Pages cannot send real headers)

- `Content-Security-Policy` meta on index + confidentialitate: `default-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'`, scripts only from self + CookieYes + Google tag domains (the WhatConverts hosts were taken out on 2026-11-26), `connect-src` adds `https://feeds.behold.so` on index. No Instagram/Facebook embeds, so those domains are not allowed. Add a domain here before adding any new third-party script in GTM.
- `<meta name="referrer" content="strict-origin-when-cross-origin">` on every page.
- X-Content-Type-Options, Permissions-Policy and X-Frame-Options cannot be set from a meta tag; they need a proxy such as Cloudflare in front of GitHub Pages.
- All untrusted data (Behold feed, Google reviews) is escaped before it goes into HTML; feed links must be `https:`.
- No secrets in the repo. If the Google Places key is added to `reviews.js`, restrict it to the domain in Google Cloud.
- Every tracked file is public: GitHub Pages serves the whole repo, this file included (`rxr-performance.ro/CLAUDE.md` answered on 2026-12-29). Write no customer name, account number, key or budget in a tracked file.

## GDPR / Cookie Consent

- **CookieYes** manages the banner + Google Consent Mode v2, **loaded via GTM** (not hardcoded). Website key: `57bb99c764307d7ce071a31fe0a303e0`. On localhost it throws "website URL has changed" — expected.
- ⚠️ Use CookieYes's GTM template on the **Consent Initialization** trigger so consent defaults are set before other tags fire. Read on 2026-12-08: in container version 12 it fires on **Initialization** (`gtm.init`), together with the Google tags. The signals seen on 2026-11-23 still came out as refused, but moving it to Consent Initialization is Rares' step in Tag Manager.
- Cookie set by CookieYes: `cookieyes-consent` (~1 year).
- CSP whitelists `cdn-cookieyes.com` (script-src) + `cdn-cookieyes.com` / `log.cookieyes.com` (connect-src).
- Privacy policy: `confidentialitate.html` (linked in footer). Mentions WhatsApp / Meta again since 2026-10-20.
- Since 2026-12-08 the privacy page names Meta lead forms (what a Facebook / Instagram ad form collects, why, kept 3 years like all contact data) and Google Ads measurement (WhatsApp taps, calls, the forwarding number, and the cookieless signal Google can get without consent: advanced consent mode, signals seen 2026-11-23). It also says the ready WhatsApp message may start with the Google ad mark. It no longer mentions a Maps embed, a future Facebook Pixel or `preturi-unlock`.
- Since 2026-12-08 the privacy page no longer claims IP anonymising: `anonymize_ip` was a Universal Analytics setting and GA4 has none. Sections 2.2 and 8 say GA4 uses the IP address only for a rough country and city and does not keep it. Do not write "anonimizare IP" again.
- Since 2026-12-08 the cookie list (7.2, now "analytics si de reclama") and section 5 name the cookies: `_ga` and `_ga_*` (2 years) and `_gcl_au` (90 days), the three that CookieYes's own scan of the live site found (its banner script, read 2026-12-08), plus `_gcl_aw` and `_gcl_gb` (90 days), which the Conversion Linker sets only after an ad click. The durations are Google's defaults (business.safety.google/adscookies); the container sets no cookie override. "14 luni" is the longest GA4 keeps visit data, not how long a cookie lives: do not write it as a cookie life again. If CookieYes's scan lists a new cookie, add it here and on the page.
- Since 2026-12-08 the privacy page says remarketing: the container (version 12, read 2026-12-08) runs a Google Ads remarketing tag on every page. CookieYes starts analytics and ads as refused, so cookies and remarketing lists come only after a yes; the cookieless signal stays.
- Since 2026-12-08 section 4 names everything that loads before any choice: Google Tag Manager, CookieYes (sends a random ID each time the banner loads) and Behold. Section 3 gives them "interesul legitim". 7.3 names IDE on doubleclick.net (Google's own cookie, 13 months in the EEA) and says who sets no cookie. Section 10 no longer promises a banner for changes. The page says "doar daca accepti" only because consent starts as refused: if CookieYes or the container changes that, the page changes too.
- Since 2026-12-08 section 2.1 says the Google ad mark comes right after "Buna!", as `utils.js` puts it. Before, it said the message "may start with" the mark.
- On 2026-12-29 the privacy page was rewritten with diacritics and in the first person ("colectez", "îmi scrii"); no fact, duration, legal ground or link changed, so the date under the title stayed. The quoted message parts stay as the message has them ("Buna!", "Am gasit RXR pe Google."). The section of Instagram posts is called "Lucrări" there, like in the menu. The older lines in this list quote the old spelling.
- **Manual step (dashboard):** enable Google Consent Mode in the CookieYes account so GTM tags respect consent.

## Third-party integrations

- **Behold.so** — Instagram JSON feed `https://feeds.behold.so/3nVTXEc9DkXMC5BLJr2Z` (CORS `*`), consumed by `instagram.js` for the Lucrări grid (6 posts). Cards show a service label (Stage 2 / Stage 1 / Codări / TCU / Diagnoză / Retrofit) plus power and torque parsed from the first caption line, and the car name. Images come from `behold.pictures` via `srcset`. On failure the section shows `.ig-fallback`. Behold sets no cookies (feed and picture headers read 2026-12-08) and loads before any cookie choice; the privacy page says both.
- **WhatsApp** — back on 2026-10-20 (marketing data: it converted best). Number `40744787446`, links `https://wa.me/40744787446?text=…` with a prefilled message per service; `RXR.whatsappUrl(message)` builds them in JS. The number is never shown as text. Every WhatsApp link must carry `no-swap` and sit inside a `.wa-wrap.no-swap` span (see Tracking aliases).
- **Phone** — every call button and link reads **"Sună acum"**. Since 2026-11-26 the `tel:` links dial the real number, 0744 787 446 (Google's own call tracking may still show a visitor who came from an ad a Google forwarding number). The number is still not shown as text: it appears only in the meta description, the JSON-LD and the privacy page.
- **Maps** — no embed any more (it was heavy); the contact section links to Google Maps directions and Waze.
- **Fonts** — served from the site since 2026-12-08 (owner), so no visit sends the visitor's IP address to Google Fonts (a German court fined a site for that in 2022). Since the rebrand it is one file, Plus Jakarta Sans (variable, weight 200-800, 78 KB), built from the font's own source at github.com/google/fonts (`ofl/plusjakartasans`), with its OFL licence in `assets/fonts/`. It has the Romanian letters, so the page's own text and the Instagram captions show in it. No page asks Google for fonts and the CSP allows fonts from the site only: do not add a Google Fonts link back. A new font goes into `assets/fonts/` with its licence. The Archivo file of the heat-map look was removed on 2026-12-29.
- Since 2026-12-08 the privacy page does not name Google Fonts: the fonts come from the site, so Google gets nothing from them.
- **WhatConverts** — removed on 2026-11-26 (owner). It was the ads firm's call tracking, loaded via GTM from 2026-09; the account belonged to that firm, which the owner took out of every product. Its GTM tag is paused since container version 12 and its three hosts are out of the CSP. Do not re-add it. If a chat widget is ever added (Tawk.to, Crisp, JivoChat, Messenger…), put its hosts in the CSP first and load it only on tap, it is heavy.

## Removed services

- **DPF / EGR / AdBlue (antipoluare)** — removed from the whole site on 2026-10-02 at the owner's request: no section, no price row, no meta/keywords, no JSON-LD offers, no footer mention. Do not re-add.

## Contact

- Phone: +40 744 787 446
- Email: contact@rxr-performance.ro (TODO: migrate to business email)
- Address: Strada Sânnicoara 6, 407042 Cluj-Napoca
- Hours: Luni–vineri, 9:00–18:00, only by appointment, closed Saturday and Sunday (owner, 2026-12-27)
- Social: facebook.com/profile.php?id=61574404772496 · instagram.com/rxrperformance · tiktok.com/@rxrperformance
- Facebook link (Rares, 2026-12-09): the Facebook page has no username, and facebook.com/rxrperformance showed "This content isn't available right now", so the JSON-LD `sameAs`, the footer link (on all three pages since 2026-12-09) and `README.md` link the page by its number. If the page gets the username `rxrperformance` in Facebook, the short address can come back; open it first.

## TODO

See [`README.md`](./README.md) `## 📌 TODO` section for the full punch list. Open items:

1. Google Places API key + Place ID for live reviews
2. Business email migration (`contact@rxr-performance.ro`)
3. CookieYes dashboard: enable Google Consent Mode
4. Point Google Ads final URLs at `https://rxr-performance.ro/`

Done: og-image, Apple touch icon, favicon, privacy policy page, GTM migration, CookieYes.
Explicitly **not wanted** (2026-07): Facebook Pixel, hardcoded GA4 / Ads tags.
