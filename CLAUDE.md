# RXR Performance — Automotive Tuning Services Website

Promotional website for automotive ECU tuning, car coding, and diagnostic services. Static HTML/CSS/JS site, **one page** (since 2026-10-20), with a dynamic vehicle database for performance lookup.

**Domain**: rxr-performance.ro
**Repo**: github.com/raresroca05/rxr-performance
**Hosting**: GitHub Pages

## Tech Stack

| Layer          | Technology                                                                                                |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| HTML           | HTML5 (semantic, Schema.org structured data), inline SVG icon sprite (`<symbol id="i-…">` + `<use>`)       |
| CSS            | Custom CSS only, one file `assets/css/main.css` (tokens in `:root`). No framework.                         |
| JavaScript     | Vanilla ES6+ (IIFE modules), all `defer`                                                                   |
| Fonts          | Served from the site: `assets/fonts/archivo-latin.woff2` (one variable Latin WOFF2, weight 400-800, width 100-125%, the same bytes Google Fonts serves) plus its OFL licence, `@font-face` at the top of `main.css`, preloaded on all 3 pages. Archivo for all text since 2026-12-08: headings at 125% width, buttons and labels at 112%, body text at 100%. |
| Tag management | Google Tag Manager (GTM-TTF724N7) — sole tracking install; GA/Ads managed in-container, nothing hardcoded |
| Instagram feed | Behold.so JSON feed                                                                                       |
| Cookie consent | CookieYes (Consent Mode v2) — loaded via GTM, key `57bb99c7…a303e0`                                       |
| Build          | None — static files, no npm                                                                               |

**No backend, no database, no package.json.** Pure static site.

## Project Structure

```
/
├── index.html                # The whole site: hero, Proiecte, Calculator, De ce RXR,
│                             # Recenzii, Servicii si preturi, Intrebari, Contact
├── servicii.html             # Redirect -> ./#servicii (maps #tuning/#codari-bmw/#diagnoza/#alte-servicii)
├── preturi.html              # Redirect -> ./#preturi
├── galerie.html              # Redirect -> ./#proiecte
├── despre-noi.html           # Redirect -> ./#despre
├── contact.html              # Redirect -> ./#contact
├── confidentialitate.html    # Privacy policy (same header/footer shell)
├── 404.html                  # Custom 404 (absolute /assets paths, served at any depth)
├── manifest.json · sitemap.xml · robots.txt · CNAME · README.md · CLAUDE.md
├── data/vehicles/*.json      # verified engine specs with source URLs (source of truth for the calculator)
├── tools/build-vehicle-db.py # builds assets/js/vehicle-database.js from data/vehicles
└── assets/
    ├── css/main.css          # Everything: tokens, buttons, header + crumbs, hero, sections, cards,
    │                         # projects, calculator, tiles, reviews, FAQ, contact, footer, action bar
    ├── fonts/                # Archivo (one variable Latin WOFF2) + its OFL licence
    └── js/
        ├── main.js           # Calculator; loads vehicle-database.js only when #calculator is near.
        │                     # Also the phone tile picker (.pick) and the picked car that follows
        │                     # the visitor (bar strip, Contact message)
        ├── vehicle-database.js # generated from data/vehicles/*.json (6,974 engines, 30 brands)
        ├── site.js           # Active section in .nav (desktop) and .crumbs (mobile); hides the
        │                     # mobile .action-bar while a [data-main-cta] row is on screen below the header
        ├── instagram.js      # Behold feed -> [data-ig-grid] cards, fetched when the grid is near
        ├── reviews.js        # Google Places reviews loader (not set up; the 3 real reviews in the HTML show)
        ├── gtm.js            # Google Tag Manager loader
        └── utils.js          # window.RXR: trackEvent, trackConversion, whatsappUrl, phone/WhatsApp click tracking,
                              # the Google ad mark, the message preview ([data-wa-preview])
```

The redirect pages keep `location.search` (so `?gclid=` from ads survives) and fall back to a `meta refresh`. Ads should still point straight at `https://rxr-performance.ro/`.

## Design (one page since 2026-10-20, heat-map look since 2026-12-08)

- **Why**: marketing said the first month with WhatsApp + the original blue design converted best; the owner asked for a single landing page where projects and contact are one tap away. On 2026-11-16 the owner asked for the look and layout of raresroca.com (the owner's own portfolio). Blue call buttons and green WhatsApp buttons stayed (marketing); the background moved from slate navy to neutral graphite, like raresroca.com. On 2026-12-08 the owner asked for a completely new design ("new fonts, new everything"), with ideas from Mobbin, and left the direction to Claude ("your pick"). The look is now a tuning map: the colour scale a calibration tool paints a torque or fuel map with, cold blue to hot red. Every word on the page stayed the same, so the Google Ads landing-page rating (see "Words that match the ads") is not disturbed. WhatsApp stays green (marketing); call buttons are white on the dark sections and near-black on the light ones (they were blue).
- **Left-aligned**: hero, section heads (`.section__head`), FAQ, contact and footer read from the left, like raresroca.com. Only the 404 page stays centered.
- **Type** (2026-12-08): one font, Archivo, a variable font whose width changes. Headings (`.display-xl`, `.display-lg`) weight 800 at 125% width (`--wide`); buttons, labels, prices and the menu at 112% (`--semi`); body text at 100%. No serif accent word, no mono font and no all-caps labels any more: the `<em>` tags came out of the headings.
- **Section labels**: each `.eyebrow` starts with a small square in the next colour of the heat scale, cold to hot down the page (`#proiecte` blue … `#contact` red, set by id at the top of `main.css`). They carry no numbers any more; a new section gets its own `--cell`. Keep exactly one `.eyebrow` per section (the privacy page has one, "Legal").
- **Section order** (marketing, 2026-10-23): hero, Proiecte, Calculator, De ce RXR, Recenzii, Servicii si preturi, Intrebari, Contact. Prices come after the reviews. Dark and light sections alternate from Proiecte down: Calculator, Recenzii and Intrebari carry `.section--light` (chalk background, dark text, made by giving the colour tokens their light values); Proiecte, De ce RXR, Servicii si preturi and Contact are dark. Keep the rhythm if sections move.
- **Hero**: two columns from 1000px: text + buttons on the left, the `.map` card on the right (one column below 1000px, the card under the buttons). The card is a torque map for a BMW 320d F30 LCI, 5 pedal rows by 7 rpm columns coloured cold to hot, then a Serie / Stage 1 switch, then 190 → 236 CP, +24% (Stage 1 and the gain turn grey on Serie), then a row "Cauta masina ta / 2.500+ vehicule in calculator" that goes to `#calculator`. The switch is two radio buttons and CSS `:has()`, no script; without `:has()` the card stays on Stage 1. On load the cells warm once from stock to Stage 1 (off under reduced motion). The peaks are the calculator's own numbers for that car (400 → 480 Nm, 190 → 236 CP, diesel 121-200 CP rule); the cells in between are an illustration shaped from those peaks, not a real ECU map, which is why the card says "Estimare". All of it is typed into the HTML (each cell's two colours sit in its `style`), so if that rule changes in `tools/build-vehicle-db.py`, update the card.
- **A calm hero (owner, 2026-12-08)**: "less loaded, easier to read, catchier". The cells carry no numbers, no row and column headings and no axis (they were 70 numbers and 12 headings); the "In atelier" line and the `.stats` strip of four numbers are gone, and the three boxed pills became one plain line above the H1 (`.hero__meta`: "Atelier in Cluj-Napoca", "Doar cu programare") and one under the buttons (`.hero__meta--proof`: "Consultanta gratuita", "160+ clienti multumiti"). "+28%" and "100% reversibil" stay in the lead line. The H1 is bigger on phones (43px at 390, was 35) and on desktop is sized to its column (`.hero .display-xl` from 1000px), because "Transilvania." stuck out of the column into the card by up to 95px. The hero went from 1.42 to 1.23 phone screens. Do not add boxes, badges or a numbers strip back to the hero; a new fact goes elsewhere on the page.
- **Rows with a label on the left** (`.aside`: Fara surprize, Atelier), the 4 steps as a `.steps` timeline (down the page on mobile, across from 900px), and the FAQ as `.split` (heading left and sticky, questions right, from 1000px).
- **Price rows** (2026-12-08): the services in `.cards` are rows split by thin lines, price and buttons on the right from 900px; only the pack (`.card--feature`) is a boxed row with a heat-coloured left edge. The three tiles of De ce RXR are rows with a thin line on top. Reviews in one row have the same height. Keep card text short; no expanding blocks inside cards.
- **Swipe rows**: `.projects` and `.reviews` are one shared rule: a row that swipes sideways with snap under 1000px (cards 76% and 86% wide on phones, 44% from 700px), a grid from 1000px (4 and 3 columns). A new swipe row joins that rule instead of copying it, and gets a `.swipe-hint` in its `.section__foot`.
- **Header**: see-through with a blur (solid where the browser has no blur). Logo with a heat-gradient line under "RXR" + (desktop) `.nav` links with a heat-coloured line under the active one + two square icon-only buttons (WhatsApp, phone), from 900px only: on phones the bottom bar holds the same two (owner, 2026-12-09). On mobile a breadcrumb strip `.crumbs` sits under the header row (Proiecte / Calculator / Recenzii / Preturi / Contact, the same five as `.nav`; the logo goes home), highlights the section in view and scrolls itself to keep it centered.
- **Buttons are small, with soft corners** (48px main, 44px square icon, 6px corners; pills until 2026-12-08). Call buttons say `<span>Suna acum</span>` (marketing, 2026-10-29); the phone number is not shown as text (2026-10-23, owner: WhatConverts showed its 0364 tracking number on the page). Service cards have one icon-only WhatsApp button with an `sr-only` label (the phone button per card went on 2026-12-09: the bar and the header already show it). On phones the two main buttons share the row and wrap when one is too wide.
- **Mobile action bar** (`.action-bar`, < 900px): "Suna acum" + "WhatsApp", two equal columns. It slides away while the hero, calculator result or contact buttons (`[data-main-cta]`) are visible, so there are never two pairs of the same buttons on screen. Its first child is an empty hidden line, `<p class="action-bar__car" hidden>`, on all three pages (the shell must match); only the calculator fills it (see "Patterns from phone apps").
- **No reveal animations, no grain, no ticker, no side chapter nav** — content is visible without JS. Only motion: the map card warming once on load, skeleton shimmer, small hovers, smooth scroll (all off under reduced motion).
- **Mobile first (90% of traffic)**: `viewport-fit=cover`, safe-area padding on the bar, 16px selects, tap targets >= 44px, buttons `white-space: nowrap`, no horizontal scroll at 360px.
- **Tap areas (owner, 2026-11-18)**: the tap size is one token, `--tap: 44px` (`.btn--sm`, `.btn--icon`, the logo link, the crumb strip through `--crumbs-h`, the footer menu, the footer's "Suna acum" and email links). On phones no link is under 44 px; from 900px the footer menu and the footer logo keep their smaller size (36px rows), like the desktop `.nav` (38px). The Contact cards (Atelier, Program, Telefon, Email) went on 2026-12-09; Contact now ends with one `.aside` row, Atelier: address, the days line, Maps and Waze. Before this the four contact links were 17 to 20 px tall, the crumbs 40, the footer menu 36 and the logo 26.
- **Speed**: hero has no images (the map card is plain HTML and CSS). The heat scale is the logo line, the section squares and the map; there are no M-stripes any more. The font is one 90 KB file (it was three, 68 KB in all). Instagram JSON is fetched when the projects grid is within 800px; images use Behold `srcset` (400/700/1000w) with `loading="lazy"`. The 786 KB vehicle database loads only when the calculator is within 600px, or on first tap/focus inside it.
- **Hero copy (marketing, 2026-10-29)**: ads also run in nearby cities, so the H1 is "Chip tuning pentru toata Transilvania.", the line above the H1 starts with "Atelier in Cluj-Napoca" and a line under the H1 lists Sibiu, Bistrita, Alba, Mures, Salaj, Satu Mare. No price in the hero. Cluj-Napoca stays in the title, meta description, JSON-LD and contact for local SEO.
- **Area served (owner, 2026-12-08)**: the FAQ answer "Lucrati si pentru clienti din afara Clujului?" and the JSON-LD `areaServed` name the seven counties (Cluj, Sibiu, Bistrita-Nasaud, Alba, Mures, Salaj, Satu Mare), the same as the Google Ads targeting until 2026-12-27 (the ads now run in three of them; the seven stay as the area served). The answer keeps the door open for others ("Daca vii din alta parte, scrie-ne..."). Do not write "toata Romania" again. The H1 "toata Transilvania" stays.
- **Words that match the ads (owner, 2026-11-19)**: Google Ads rated the landing page "below average" on 19 of 20 keywords while speed tested fine (97 on phones), so the words people search were added. The De ce RXR H2 is "Soft tuning auto, fara riscuri.", the prices H2 is "Chip tuning la preturi clare, fara surprize.", and four FAQ entries explain Stage 1, the other names for it (chip tuning, soft tuning auto, tuning ECU, remapare ECU), the cars and the guarantee. Change one thing at a time and watch the rating before the next change.
- **Work guarantee** has no time limit (owner confirmed 2026-11-19). It is written in the "Siguranta si garantie" tile, the "Fara surprize" list and the FAQ; the ads promise it ("Oferim Garantia Lucrarilor"). Nothing beyond "lucrarea software are garantie, fara limita de timp" was confirmed, so do not write terms.
- **Years of experience** stay off the site (owner, 2026-11-19), although the ads said "Peste 8 ani experienta". Do not add a number of years.
- **Stage 2 and Stage 3** (owner, 2026-11-27): the owner does them, price on request. Stage 2 is the software for cars with a downpipe, a sport air filter and an exhaust. One FAQ entry, "Faceti si Stage 2 sau Stage 3?", says so, because Google Ads searches for these words land on the page. Nothing was confirmed about what Stage 3 includes or about fitting the parts, so do not write more than that, and no price.
- **Dyno test, an extra** (owner, 2026-12-27): RXR has no dyno of its own. The test is an extra, by appointment, on another shop's dyno in Cluj-Napoca, 500 RON an hour. One FAQ entry, "Faceti si test pe dyno?", says so, and the Google Business service "Test pe dyno, cu programare" has the same price. Never write that RXR owns a dyno, and do not name the other shop: it does tuning too.
- **No downpipe on the page** (owner, 2026-12-08): the Stage 2 answer names only a sport air filter and an exhaust, like the ads since 2026-12-07. Do not write "downpipe" on a page again.
- **"Resoftare" words** (owner, 2026-12-06): people also search "resoftare auto", "soft auto" and "soft masina", and the ads reached those searches only by accident because none of the words was on the page. One FAQ entry, "Faceti si resoftare auto?", says they are other names for chip tuning, that is Stage 1. Keywords for these words go into Google Ads only after this is live.
- **Words from Search Console (owner, 2026-12-11)**: Search Console (8 Dec, last 28 days: 46 free clicks from 851 showings, position 7) showed "remapare auto" at about 15th place and "tuning auto cluj" at about 8th, and neither phrase was on the page. The FAQ answer on the other names of chip tuning now ends with "remapare auto", and the meta description starts "Chip tuning Stage 1 si tuning auto in Cluj-Napoca". "Stage 1 cluj" sits at about 7th although the title already says "Stage 1 Cluj-Napoca": that is reviews, the Business Profile and links from other sites, not words, so do not stuff it in. Compare with the numbers above two to three weeks after the push.
- **By appointment only** (owner, 2026-12-06; days and hours changed by the owner on 2026-12-27): the workshop works only by appointment, Monday to Friday, 9:00 to 18:00, closed Saturday and Sunday. The line above the hero H1 says "Doar cu programare", without the days, to stay one short line; the Atelier row in Contact and the FAQ entry "Cum fac o programare?" say it in full, "de luni pana vineri, intre 9:00 si 18:00"; `openingHoursSpecification` stays out of the JSON-LD, because Google asks shops that work only by appointment not to list opening hours. The Google Ads campaign runs in the same hours since 2026-12-27, and only in Cluj, Salaj and Bistrita-Nasaud. If the hours change, change them on the site, in the Google Business description, in WhatsApp Business and in the ad schedule.
- **"160+ clienti multumiti"** is real (owner confirmed 2026-10-29). Since 2026-12-08 it sits in the line under the hero buttons.
- **Real reviews only** (owner, 2026-12-07): the three reviews in Recenzii were examples typed into the HTML, with made-up names and "Cluj-Napoca" under them. They were swapped for three real Google reviews (Razvan V., Dancu C., Maxx 55), each text as written minus its diacritics, with "Recenzie Google" under the name. The line under the stars reads "13 recenzii Google": Google showed 5,0 from 13 reviews on 2026-12-07. Never put an example or invented review on the page: EU consumer rules ban fake reviews shown as real. When the count on Google changes, update the "13" by hand (`reviews.js` would do it once its key and Place ID are set).
- **"2.500+ vehicule in calculator"** is the number the owner wants shown (2026-10-07); the DB itself now has 6,974 entries, so the claim is true. Do not change it unless the owner asks. Since 2026-12-08 it sits in the map card's last row, under "Cauta masina ta".
- **Patterns from phone apps** (owner, 2026-12-08, after a look at new iOS apps on Mobbin; all six in one change, so a change in leads cannot be pinned on one of them):
  - **Tile picker on phones** (`.pick`, under 700px): the four dropdowns become one question per screen with big tiles, "Pasul 1 din 4" and a four-part progress line, a back button, and a search box when a list has more than 12 entries. Brands start with the seven named under "Fara surprize" (`POPULAR_BRANDS` in `main.js`) plus a "Toate (30)" tile; brand and model tiles sit in two columns, generation and engine in one. The tiles only set the same four `<select>`s and fire `change`, so the lookup, the result and `vehicle_lookup` are untouched, and from 700px the dropdowns show as before. **Off switch**: remove `data-picker` from `<div class="calc" data-picker>` and the dropdowns are back on every width. If the car data fails to load, the dropdowns show with "Calculatorul nu s-a incarcat".
  - **Good-news box in the result** (`.assure.assure--box`): "Diagnoza gratuita daca faci tuning la noi" and "100% reversibil, software-ul original salvat". Both facts were already on the page; add nothing here that is not said elsewhere.
  - **The picked car follows the visitor**: after a result, the bottom bar shows one line above its buttons ("BMW Seria 3 · 320d 2.0 190 CP" and "236 CP estimat", via `.has-car` on `<html>`, which also makes room for the taller bar), and the bar's WhatsApp button and the Contact WhatsApp button (`#contact-wa`) send the calculator's message. A WhatsApp button carries the car only where the page shows the car next to it; header, hero, service cards and ready messages keep their own text. Changing a dropdown or tile puts everything back.
  - **Message preview in Contact** (`.bubble`): the ready message is shown above the buttons, with "marca, anul si motorul" as the part the visitor adds. The text is read from the link itself (`data-wa-preview="contact-wa"`, `RXR.initWhatsappPreviews`, which also follows later changes of that link), so it always shows what will be sent, the Google ad mark included.
  - **Ready messages in Contact** (`.asks`): four rows, each a WhatsApp link with its own text (programare, Stage 1 TCU, cat dureaza, diagnoza), every text ending in "Masina mea este: ". They follow the tracking pattern like every `wa.me` link. The index page now has 15 WhatsApp links.
  - **Reviews swipe sideways** under 1000px (see "Swipe rows"); the score, the count and the Google button were already there.
  - **Files can be out of step for 10 minutes after a push** (GitHub Pages lets a browser keep a file that long, and only the stylesheet has `?v=`). New page pieces that scripts fill are therefore written in the HTML (the bar line, the picker), and a script never calls a helper that only a newer copy of another script has.
- **Fewer choices (owner, 2026-12-09, after lawsofux.com/hicks-law)**: the more choices on a screen, the longer people take to pick one. On phones the header's two icon buttons are hidden (the bottom bar, or a main button row, always shows the same two); the price cards keep only their WhatsApp button; Contact lost the four cards and the social row (Atelier row instead; Instagram, Facebook and TikTok are text links in the footer of all three pages); the Certificari row became one line in the "Echipament profesional" tile, so the two links to the Alientech and BIMDOC Instagram accounts are gone; the always-on calculator disclaimer moved into the result note; three FAQ entries said what the page already said (Pot reveni..., Consultanta..., Cum se face plata?) and went. No search word left the page. The four ready messages in Contact stayed, because they shipped on 2026-12-08 and are still being read. The phone went from 12.3 to about 11.3 screens; prices from 12 buttons to 6, FAQ from 12 to 9, Contact from 13 choices to 8.
- **More room to read (owner, 2026-12-09, "make them easier to breathe and read")**: spacing is five tokens in `:root`, phone / from 900px: `--section-y` 96 / 136 (was 72 / 104), `--head-gap` 20 / 24 (inside a section head and Contact), `--head-y` 48 / 72 (head to content), `--block-y` 56 / 80 (a labelled row, `.subhead` adds 16), `--row-y` 28 / 32 (padding of tiles, price rows, steps, the section foot). Phone side margins `--gutter` 20px (was 16; 24 from 700px as before, so the hero column and its H1 did not move: lines end 15px or more inside it at 1000 and 1440). Body text line height `--read` 1.7 (was 1.6), lead 1.65, section headings 1.06; FAQ rows 68px with 28px under an answer; reviews 28px inside; footer 72px on top. A new gap uses one of these tokens. The page grew from about 11.3 to 12.8 phone screens (390 x 844); the hero buttons still end at 617px.
- **One power figure, "pana la +28%"** (owner, 2026-12-08): the hero line, the pack card, the FAQ entry "Ce este un soft Stage 1?" and the JSON-LD ECU offer all say "pana la +28%", marked "(estimat)". It is the calculator's top estimate (diesel turbo up to 120 CP, see "Calculator algorithm") and the figure in the Stage 1 ads. No measured gain is on file. Torque tops out at +25% in the same rules, so the figure is for power only. Do not write +30% or 15-30% again.
- **A calculator figure is always called an estimate** (2026-12-28, first repair of the rebrand): the result's ready WhatsApp message says "Calculatorul estimeaza X CP si Y Nm" (it said "arata"), and the note under the result no longer offers "cifre exacte" by phone: measured figures come only from the dyno test (see "Dyno test, an extra"). Do not write "cifre exacte", or a calculator figure without "estimat" near it.

## Key Patterns

- **IIFE pattern** — all JS files use Immediately Invoked Function Expressions
- **RXR namespace** — global `window.RXR` object for shared utilities
- **Romanian UI** — all content in Romanian (no diacritics, to avoid encoding issues)
- **No build step** — edit HTML/CSS/JS directly, deploy static files
- **Commit author**: `Rares Roca <contact@rxr-performance.ro>`
- **Shared shell** (header, crumbs, footer, action bar, icon sprite) is duplicated in `index.html`, `confidentialitate.html` and `404.html` — keep them in sync. On other pages the links point to `index.html#…` (`/#…` on 404).
- **Tracking aliases (keep!)**: every `tel:` link carries `btn-cta`; every `wa.me` link (buttons and the `.ask` rows in Contact) carries `btn-cta-wa no-swap` AND sits inside `<span class="wa-wrap no-swap">…</span>` (`.wa-wrap` is `display: contents`, so it adds no box). The GTM triggers match the link URL (contains `wa.me` or `tel:`), not these classes (container read 2026-11-23). The wrapper was added because WhatConverts skipped the children of a `no-swap` element but still rewrote that element's own `href`, and changed `wa.me/40744787446` into its tracking number (seen live 2026-10-23). WhatConverts no longer runs (2026-11-26), so the wrapper guards nothing now; it stays because it adds no box and costs nothing.
- `.hidden` and `[hidden]` are `display:none !important` (calculator result relies on this)

## Color Theme (heat map, 2026-12-08)

```
--night:    #0f1419   --night-2: #151b22   --night-3: #1c242d   (dark sections, cards, fields)
--chalk:    #eceff2   --chalk-2: #f8f9fa   (light sections and their cards)
--ink:      #0f1419   (text and call buttons on light sections)
--heat-1..7: #5b8cff #3cc3e6 #3fd08f #b5dc4a #ffd23f #ff9a3c #ff5d47   (cold to hot: map cells,
            section squares, picker bar; --heat is the gradient of all seven: logo line, 404)
--text:     #eef1f4   --text-2: #b9c2cc   --text-3: #8b96a3   (light sections: ink, #3b4652, #5b6672)
--call:     #eef1f4 on dark, ink on light   (call buttons; their text is the other one)
--hot-text: #ff8a3d on dark, #b93d0a on light   (Stage 1 numbers)
--gain:     #3ccf7f on dark, #0d7440 on light   (gains, green dots, the good-news box)
--wa:       #14843f   --wa-ink: #ffffff   (WhatsApp buttons, white text 4.8:1)
--wa-text:  #25d366 on dark, #0f7a3a on light   (green check icons and text)
--bubble:   #0e4f3a   --bubble-ink: #e9f7ee   (the WhatsApp message preview)
--star:     #ffc53e on dark, #d4960a on light
--focus:    #7aa7ff on dark, #1d4ed8 on light
```

All defined once in `assets/css/main.css` `:root`; `.section--light` gives the text, line, button and accent tokens their light values. Contrast checked on 2026-12-08: dark text on every map cell 6:1 or more, the small grey text 6.2:1 on dark and 5.1:1 on light. `theme-color` (all three pages), the manifest `background_color` and the five redirect pages use `#0f1419`.

## Pricing (updated 2026-10-20)

All "incepand de la", set from a market check of Romanian tuning shops (2026-10-20): Pack Stage 1 ECU + TCU 1.750 RON (card says "Economisesti 250 lei" vs 1.250 + 750) · Stage 1 ECU 1.250 RON · Stage 1 TCU 750 RON · Codari BMW 150 RON · Diagnoza 150 RON, free with a tuning job · Alte servicii la cerere. Market then: Stage 1 mostly 1.300-1.800 RON, TCU 1.000-1.500 RON, diagnosis 100-150 RON, one BMW coding 50-150 RON. Lowered on 2026-10-29 (owner): pack 2.000 → 1.750, ECU 1.500 → 1.250, TCU 1.000 → 750 (pack kept at 1.750, so the saving dropped from 500 to 250 lei). Card labels read "incepand de la". The hero shows no price on purpose (owner, 2026-10-29: no price "in your face" on the first screen); prices live only in the Servicii si preturi cards. The meta, og and twitter descriptions say "de la 1.250 RON" — keep them in sync with the cards.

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
- Open Graph + Twitter Card (og-image.png is 1800x945 PNG); title targets "Chip tuning Stage 1 Cluj-Napoca"; no keywords meta (search engines ignore it)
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
- **Manual step (dashboard):** enable Google Consent Mode in the CookieYes account so GTM tags respect consent.

## Third-party integrations

- **Behold.so** — Instagram JSON feed `https://feeds.behold.so/3nVTXEc9DkXMC5BLJr2Z` (CORS `*`), consumed by `instagram.js` for the Proiecte grid (8 posts). Cards show a service chip (Stage 2 / Stage 1 / Codari / TCU / Diagnoza / Retrofit) plus power/torque chips parsed from the first caption line, and the car name. Images come from `behold.pictures` via `srcset`. On failure the section shows `.ig-fallback`. Behold sets no cookies (feed and picture headers read 2026-12-08) and loads before any cookie choice; the privacy page says both.
- **WhatsApp** — back on 2026-10-20 (marketing data: it converted best). Number `40744787446`, links `https://wa.me/40744787446?text=…` with a prefilled message per service; `RXR.whatsappUrl(message)` builds them in JS. The number is never shown as text. Every WhatsApp link must carry `no-swap` and sit inside a `.wa-wrap.no-swap` span (see Tracking aliases).
- **Phone** — every call button and link reads **"Suna acum"**. Since 2026-11-26 the `tel:` links dial the real number, 0744 787 446 (nothing swaps them to a WhatConverts number any more; Google's own call tracking may still show a visitor who came from an ad a Google forwarding number). The number is still not shown as text: it appears only in the meta description, the JSON-LD and the privacy page.
- **Maps** — no embed any more (it was heavy); the contact section links to Google Maps directions and Waze.
- **Fonts** — served from the site since 2026-12-08 (owner). Since the redesign of the same day it is one file, Archivo (variable, weight 400-800, width 100-125%, Latin letters, 90 KB), the same bytes Google Fonts serves (SHA-256 compared on 2026-12-08), with its OFL licence in `assets/fonts/`. Before, every visit sent the visitor's IP address to Google Fonts, before any cookie choice (a German court fined a site for that in 2022). No page asks Google for fonts now and the CSP allows fonts from the site only: do not add a Google Fonts link back. A new font goes into `assets/fonts/` with its licence, Latin letters only. The site's own text has no diacritics. Instagram captions can have them: `instagram.js` drops accents only to match brand and service names, not in what it shows, and the Romanian letters with a breve or a comma below are not in the Latin file, so those few letters show in the phone's own font.
- Since 2026-12-08 the privacy page does not name Google Fonts: the fonts come from the site, so Google gets nothing from them.
- **WhatConverts** — removed on 2026-11-26 (owner). It was the ads firm's call tracking, loaded via GTM from 2026-09; the account belonged to that firm, which the owner took out of every product. Its GTM tag is paused since container version 12 and its three hosts are out of the CSP. Do not re-add it. If a chat widget is ever added (Tawk.to, Crisp, JivoChat, Messenger…), put its hosts in the CSP first and load it only on tap, it is heavy.

## Removed services

- **DPF / EGR / AdBlue (antipoluare)** — removed from the whole site on 2026-10-02 at the owner's request: no section, no price row, no meta/keywords, no JSON-LD offers, no footer mention. Do not re-add.

## Contact

- Phone: +40 744 787 446
- Email: contact@rxr-performance.ro (TODO: migrate to business email)
- Address: Strada Sannicoara 6, 407042 Cluj-Napoca
- Hours: Luni-Sambata, only by appointment, no clock hours (owner, 2026-12-06)
- Social: facebook.com/profile.php?id=61574404772496 · instagram.com/rxrperformance · tiktok.com/@rxrperformance
- Facebook link (Rares, 2026-12-09): the Facebook page has no username, and facebook.com/rxrperformance showed "This content isn't available right now", so the JSON-LD `sameAs`, the footer link (on all three pages since 2026-12-09) and `README.md` link the page by its number. If the page gets the username `rxrperformance` in Facebook, the short address can come back; open it first.

## TODO

See [`README.md`](./README.md) `## 📌 TODO` section for the full punch list. Open items:

1. Google Places API key + Place ID for live reviews
2. Business email migration (`contact@rxr-performance.ro`)
3. CookieYes dashboard: enable Google Consent Mode
4. Point Google Ads final URLs at `https://rxr-performance.ro/`

Done: og-image, Apple touch icon, privacy policy page, GTM migration, CookieYes.
Explicitly **not wanted** (2026-07): Facebook Pixel, hardcoded GA4 / Ads tags.
