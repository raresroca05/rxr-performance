# RXR Performance — Site oficial

[![Status](https://img.shields.io/badge/status-live-success)](https://rxr-performance.ro)
[![License](https://img.shields.io/badge/license-private-lightgrey)](#)

Site promotional pentru atelierul RXR Performance — tuning ECU Stage 1, codari BMW si diagnoza auto. Site complet static (HTML/CSS/JS) hostat pe **GitHub Pages**, fara backend.

- 🌐 **Live**: [rxr-performance.ro](https://rxr-performance.ro)
- 📍 **Locatie**: Strada Sannicoara 6, 407042 Cluj-Napoca
- 📞 **Telefon**: +40 744 787 446
- 📧 **Email**: contact@rxr-performance.ro
- 🕒 **Program**: Luni-Sambata, doar cu programare
- 📱 **Social**: [Facebook](https://www.facebook.com/profile.php?id=61574404772496) · [Instagram](https://www.instagram.com/rxrperformance) · [TikTok](https://www.tiktok.com/@rxrperformance)

---

## 📋 Cuprins

- [Stack tehnologic](#stack-tehnologic)
- [Structura proiectului](#structura-proiectului)
- [Pagini si functionalitati](#pagini-si-functionalitati)
- [Servicii si preturi](#servicii-si-preturi)
- [Securitate, SEO si conformitate](#securitate-seo-si-conformitate)
- [Deployment](#deployment)
- [TODO — ce mai trebuie facut](#-todo--ce-mai-trebuie-facut)

---

## Stack tehnologic

| Strat | Tehnologie |
|---|---|
| HTML | HTML5 semantic, Schema.org structured data |
| CSS | CSS custom, fara framework — un singur fisier `main.css` |
| JavaScript | Vanilla ES6+ (pattern IIFE) |
| Fonts | Servit de pe site (`assets/fonts/`, un singur fisier WOFF2 cu licenta OFL), nu de la Google: Archivo (din 2026-12-08), un font care isi schimba latimea: titluri late, butoane si etichete putin mai late, textul normal |
| Tag management | Google Tag Manager (`GTM-TTF724N7`) — singura instalare de tracking; GA/Ads se gestioneaza in container, nimic hardcodat |
| Instagram feed | [Behold.so](https://behold.so) JSON feed (`feeds.behold.so`), randat de `instagram.js` |
| Cookie consent | [CookieYes](https://www.cookieyes.com) — Consent Mode v2, incarcat prin GTM |
| Build | **Niciun build** — fisiere statice, fara npm |
| Hosting | GitHub Pages |

---

## Structura proiectului

```
.
├── index.html                    Site-ul intreg, pe o singura pagina: hero, Proiecte, Calculator,
│                                 De ce RXR, Recenzii, Servicii si preturi, Intrebari, Contact
├── servicii.html                 Redirectioneaza la index.html#servicii (pastreaza ?gclid etc.)
├── preturi.html                  Redirectioneaza la index.html#preturi
├── galerie.html                  Redirectioneaza la index.html#proiecte
├── despre-noi.html               Redirectioneaza la index.html#despre
├── contact.html                  Redirectioneaza la index.html#contact
├── confidentialitate.html        Politica de confidentialitate
├── 404.html                      Pagina custom 404
├── manifest.json                 PWA manifest
├── sitemap.xml                   Sitemap (index + confidentialitate)
├── robots.txt                    Reguli crawlere + sitemap + bloc crawlere AI
├── CNAME                         Configurare domeniu (rxr-performance.ro)
├── README.md                     Acest fisier
├── CLAUDE.md                     Context pentru Claude Code
│
├── data/vehicles/                Fise tehnice verificate, cu sursa pe fiecare rand
├── tools/build-vehicle-db.py     Genereaza baza de date a calculatorului
│
└── assets/
    ├── css/
    │   └── main.css              Tot stilul: culori, butoane, header, sectiuni, carduri, footer
    ├── fonts/                    Fontul site-ului (Archivo, un fisier) si licenta lui
    └── js/
        ├── main.js               Calculator (lista de masini se descarca doar cand ajungi la el); pe telefon alegerea pe pasi; masina aleasa in bara de jos
        ├── vehicle-database.js   Generat din data/vehicles (6.974 motoare, 30 marci)
        ├── site.js               Meniul activ (desktop + breadcrumb pe mobil), bara de jos pe mobil
        ├── instagram.js          Proiectele de pe Instagram (Behold), incarcate cand te apropii de ele
        ├── reviews.js            Loader recenzii Google Places (neconfigurat; se vad cele 3 recenzii reale din HTML)
        ├── gtm.js                Loader Google Tag Manager (snippet extern din `<head>`)
        └── utils.js              Namespace `window.RXR`, tracking telefon + WhatsApp, link WhatsApp
```

---

## Pagina principala (one page)

- **Header**: logo, meniu (desktop), buton WhatsApp si buton telefon (doar iconite, doar pe desktop; pe telefon le are bara de jos). Pe mobil, sub header e un meniu tip breadcrumb (Proiecte / Calculator / Recenzii / Preturi / Contact).
- **Aspect** (din 2026-12-08, design complet nou la cererea proprietarului, directia aleasa de Claude): pagina arata ca o harta de tuning, cu culori de la albastru rece la rosu cald, ca intr-un program de calibrare. Sectiunile alterneaza intre inchis si deschis (Calculator, Recenzii si Intrebari sunt deschise), iar titlul fiecarei sectiuni are un patratel in culoarea urmatoare de pe scara, fara numere. Un singur font, Archivo. Butoanele de apel sunt albe pe fond inchis si negre pe fond deschis; WhatsApp a ramas verde. Textele de pe pagina au ramas exact aceleasi, ca sa nu se schimbe nota din Google Ads. Inainte (2026-11-16 - 2026-12-08): aspectul raresroca.com, gri-inchis cu albastru.
- **Hero**: „Chip tuning pentru toata Transilvania", atelier in Cluj-Napoca, clienti din Sibiu, Bistrita, Alba, Mures, Salaj, Satu Mare; fara pret in hero (preturile sunt doar la Servicii si preturi), butoane „Suna acum" si „WhatsApp" (numarul nu apare ca text pe pagina). In dreapta (sub butoane pe telefon si tableta), un card cu o harta de cuplu pentru BMW 320d F30 (5 randuri de pedala, 7 coloane de turatie, doar culori, fara cifre in casute), un buton Serie / Stage 1, apoi 190 CP de serie, 236 CP estimat, +24%, cifrele din calculator, si un rand „Cauta masina ta" (2.500+ vehicule in calculator) care duce la calculator. Casutele sunt o ilustratie facuta din aceste cifre, nu o harta reala, de aceea cardul scrie „Estimare".
- **Hero mai aerisit** (2026-12-08, cererea proprietarului: „sa nu fie atat de incarcat, mai citibil, mai catchy"): fara cifrele din casute, fara axe, fara banda cu 4 statistici si fara etichetele cu chenar. Deasupra titlului un rand simplu („Atelier in Cluj-Napoca", „Doar cu programare"), sub butoane altul („Consultanta gratuita", „160+ clienti multumiti"). Titlul e mai mare pe telefon, iar pe desktop incape in coloana lui. Nu mai adaugati casete sau o banda de cifre in hero.
- **Proiecte**: ultimele 8 postari de pe Instagram (Behold JSON feed). Pe mobil se gliseaza.
- **Calculator Stage 1**, **De ce RXR** (certificarile intr-un rand, 4 pasi), **Recenzii**.
- **Servicii si preturi** (dupa recenzii, la cererea marketingului): 6 randuri (pachetul intr-un chenar), fiecare cu pret si doua butoane mici (WhatsApp cu mesaj pregatit pentru serviciul respectiv, telefon).
- **Intrebari frecvente**, **Contact** (butoane, mesaje gata scrise, apoi adresa, zilele si Maps/Waze; Instagram, Facebook si TikTok sunt in footer).
- **Cuvintele din reclame** (2026-11-19): Google Ads nota pagina „sub medie", desi viteza e buna. Am pus in titluri si in 4 intrebari noi cuvintele pe care le cauta oamenii (chip tuning, soft tuning auto, soft Stage 1, tuning ECU, remapare ECU). Garantia lucrarii, fara limita de timp, apare la „De ce RXR", la „Fara surprize" si la intrebari. Anii de experienta nu apar pe site.
- **Stage 2 si Stage 3** (2026-11-27): se fac, cu pret la cerere. Stage 2 este softul pentru masini cu downpipe, filtru de aer sport si evacuare. Apare intr-o singura intrebare noua la „Intrebari frecvente", pentru ca reclamele Google pentru aceste cautari duc la pagina. Din 2026-12-08 pagina nu mai numeste downpipe-ul: scrie doar filtru de aer sport si evacuare, la fel ca reclamele.
- **Resoftare auto** (2026-12-06): oamenii cauta si „resoftare auto", „soft auto", „soft masina", iar cuvintele nu erau pe site. Apar intr-o singura intrebare noua, „Faceti si resoftare auto?", care spune ca sunt alte nume pentru chip tuning, adica Stage 1.
- **Cuvinte din Search Console** (2026-12-11): Search Console arata ca oamenii cauta „remapare auto" si „tuning auto cluj", iar pagina nu avea aceste cuvinte. Raspunsul despre celelalte nume ale chip tuning-ului se termina acum cu „remapare auto", iar descrierea pentru Google incepe cu „Chip tuning Stage 1 si tuning auto in Cluj-Napoca".
- **Doar cu programare** (2026-12-06): programul este „Luni - Sambata, doar cu programare", fara ore. In hero scrie scurt „Doar cu programare"; la Contact (randul Atelier) si la intrebarea „Cum fac o programare?" apar si zilele. Orele au iesit si din datele Schema.org. La fel pe Google Business si pe WhatsApp Business.
- **Recenzii reale** (2026-12-07): cele 3 recenzii de pe pagina erau exemple scrise de noi. Acum sunt 3 recenzii reale de pe Google, cu textul neschimbat (doar fara diacritice) si „Recenzie Google" sub nume. Sub stele scrie „13 recenzii Google" (5,0 din 13 pe Google, la 2026-12-07); cand numarul creste, se schimba de mana. Nu punem niciodata recenzii inventate pe site.
- **Zone de atingere** (2026-11-18): pe mobil niciun link nu e sub 44 px: logo, meniul breadcrumb, meniul din footer, „Suna acum" si emailul din footer. Cardurile de la Contact au iesit pe 2026-12-09.
- Pe mobil, bara de jos cu „Suna acum" si „WhatsApp" apare doar dupa ce treci de butoanele din hero.
- **Mai putine alegeri** (2026-12-09, dupa legea lui Hick: cu cat sunt mai multe variante pe ecran, cu atat omul alege mai greu): pe telefon headerul nu mai are cele doua butoane (le are bara de jos); cardurile de pret au doar butonul WhatsApp; la Contact au iesit cele 4 carduri si randul cu retele sociale (acum un singur rand „Atelier"; retelele sunt in footer); certificarile sunt o propozitie in „Echipament profesional"; nota din calculator e doar langa rezultat; trei intrebari care repetau pagina au iesit. Niciun cuvant cautat pe Google n-a iesit de pe pagina.
- **Mai mult spatiu** (2026-12-09, cererea proprietarului: „sa respire si sa se citeasca mai usor"): spatiile sunt cinci valori comune in `main.css` (intre sectiuni, in titlul sectiunii, de la titlu la continut, intre blocuri, in randuri), margini laterale de 20px pe telefon si randuri de text mai aerisite. O spatiere noua foloseste una dintre aceste valori.
- **Idei din aplicatii de telefon** (2026-12-08, dupa aplicatiile noi de pe Mobbin; toate sase intr-o singura schimbare):
  - **Calculator pe pasi** (doar pe telefon, sub 700 px): in locul celor 4 liste, cate o intrebare pe ecran, cu placute mari, „Pasul 1 din 4", linie de progres, buton inapoi si cautare la listele lungi. La marci apar intai cele 7 de la „Fara surprize", apoi „Toate (30)". Se opreste scotand `data-picker` din `<div class="calc" data-picker>`; de la 700 px raman listele.
  - **Caseta verde in rezultat**: „Diagnoza gratuita daca faci tuning la noi" si „100% reversibil, software-ul original salvat".
  - **Masina aleasa te urmeaza**: dupa rezultat, bara de jos arata masina si puterea estimata deasupra butoanelor, iar butonul WhatsApp din bara si cel de la Contact trimit mesajul din calculator.
  - **Mesajul se vede inainte**: la Contact, deasupra butoanelor, apare mesajul de WhatsApp gata scris, cu „marca, anul si motorul" ca parte de completat.
  - **Mesaje gata scrise**: la Contact, 4 randuri care deschid WhatsApp cu textul lor (programare, Stage 1 TCU, cat dureaza, diagnoza).
  - **Recenziile se gliseaza** pe telefon si tableta, ca proiectele.

### Calculator vehicule

Baza de date are 6.974 de motoare (30 de marci, 265 de modele, 2000-2026), cu puterea si cuplul de serie din fise tehnice reale. Sursa fiecarui rand e in `data/vehicles/*.json`; fisierul `assets/js/vehicle-database.js` se genereaza cu `python3 tools/build-vehicle-db.py --write`.

Stage 1 e o estimare dupa tipul motorului: diesel turbo +15-28%, benzina turbo +12-25%, atmosferic +6% (cu nota ca acolo castigul e mic), plug-in hybrid +10%. Valorile sunt marcate clar ca orientative.

---

## Servicii si preturi

| Serviciu | Pret (RON) |
|---|---|
| Stage 1 ECU + TCU (pachet) | incepand de la **1.750** (economisesti 250 lei) |
| Stage 1 Motor (ECU) | incepand de la **1.250** |
| Stage 1 Cutie (TCU) | incepand de la **750** |
| Codari BMW | incepand de la **150** |
| Diagnoza Auto | incepand de la **150** (gratuita la tuning) |

Toate preturile sunt orientative — final dupa consultatie gratuita (telefon sau WhatsApp).

---

## Securitate, SEO si conformitate

✅ **Securitate** — pe fiecare pagina:
- `Content-Security-Policy` (doar domeniile folosite; fara `object`, `base` sau formulare externe)
- `referrer`: `strict-origin-when-cross-origin`
- Datele din afara (Instagram, recenzii Google) sunt curatate inainte de afisare
- HTTPS fortat (GitHub Pages)

✅ **SEO** — pe fiecare pagina:
- Meta `title`, `description`
- `<link rel="canonical">`
- Open Graph complet + Twitter Card
- Schema.org `AutomotiveBusiness` cu adresa Cluj-Napoca + GPS + sameAs FB/IG/TikTok (fara orar din 2026-12-06: se lucreaza doar cu programare)
- Schema.org `BreadcrumbList`
- `hreflang="ro"` + geo-targeting Romania
- `sitemap.xml` (toate paginile) + `robots.txt` (cu sitemap)
- `404.html` custom

✅ **GDPR / Cookie consent** (via **CookieYes**):
- Banner + Google Consent Mode v2 gestionate de CookieYes
- Incarcat **prin GTM** (nu hardcodat in cod) — website key `57bb99c764307d7ce071a31fe0a303e0`
- ⚠️ In GTM foloseste template-ul CookieYes pe trigger-ul **Consent Initialization** (ca defaults-urile de consimtamant sa fie setate inainte de restul tag-urilor)
- Cookie: `cookieyes-consent` (~1 an); vechiul banner custom (`cookie-consent.js`) a fost eliminat
- CSP whitelist: `cdn-cookieyes.com` + `log.cookieyes.com`

✅ **Anti-LLM scraping** (in `robots.txt`):
- Blocheaza GPTBot, ChatGPT-User, CCBot, anthropic-ai, Google-Extended

---

## Deployment

Site static pe **GitHub Pages**, branch `main`:

1. Modificari → `git push origin main`
2. GitHub Pages redeployeaza automat in ~1-2 minute
3. Custom domain configurat prin `CNAME` (rxr-performance.ro)

**Zero build, zero npm, zero CI.** Editezi HTML/CSS/JS direct, dai push, gata.

---

## 📌 TODO — ce mai trebuie facut

### ✅ Rezolvate

- [x] **Email business pe domeniul propriu** — `contact@rxr-performance.ro` activ pe tot site-ul
- [x] **Politica de confidentialitate** — `confidentialitate.html` live, linkata in banner cookie si in footer pe toate paginile
- [x] **Sitemap & robots.txt** — generate cu toate paginile + blocaje crawlere AI
- [x] **404 custom** — `404.html` cu butoane CTA
- [x] **Schema.org AutomotiveBusiness** — pe toate paginile
- [x] **Open Graph + Twitter Card** — completate pe toate paginile
- [x] **Security headers** — Permissions-Policy, CSP, Referrer-Policy, X-Content-Type-Options
- [x] **GDPR cookie consent** — CookieYes (Consent Mode v2), inaintea GTM
- [x] **Imagine OG** — `og-image.png` (1800x945) referita corect in toate meta tags
- [x] **Apple Touch Icon** — `apple-touch-icon.png` (180x180) logo RXR pe slate, linkata pe toate paginile
- [x] **Google Tag Manager** — `GTM-TTF724N7`, singura instalare de tracking (fara GA4/Ads hardcodat)
- [x] **CTA-uri** — „Suna acum" + WhatsApp (WhatsApp readus pe 2026-10-20; WhatConverts scos pe 2026-11-26, butoanele suna la numarul real)
- [x] **Google Search Console + sitemap** — verificat si sitemap-ul cu 7 URL-uri acceptat

### ❌ Ramase (necesita actiune din partea ta)

> **Nota (2026-07):** Google Ads si Facebook Pixel **nu se doresc** — nu se instaleaza nimic hardcodat. Orice tracking se face exclusiv prin containerul GTM.

#### 1. CookieYes → Consent Mode
- **Unde**: dashboard-ul CookieYes (nu in cod)
- **Pas**: activeaza **Google Consent Mode** ca tagurile din GTM sa respecte consimtamantul

#### 2. Google Places API pentru recenzii live
- **Fisier**: `assets/js/reviews.js`
- **Cauta**: `CONFIG.apiKey` si `CONFIG.placeId` (golite momentan)
- **Pasi**:
  1. [Google Cloud Console](https://console.cloud.google.com/google/maps-apis) → enable „Places API"
  2. Creezi API key, restrictionezi la `rxr-performance.ro/*` (HTTP referrer)
  3. [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) → cauti „RXR Performance Cluj-Napoca"
  4. Completezi cele 2 valori in `reviews.js`
- **Status**: ❌ Neconfigurat. Pe pagina sunt 3 recenzii reale copiate de mana de pe Google (2026-12-07)

#### 3. Email business
- Migrare completa catre `contact@rxr-performance.ro` (activ pe site; de confirmat casuta)

### Optional (nice to have)

- [ ] Submit sitemap in [Google Search Console](https://search.google.com/search-console)
- [ ] Setup [Microsoft Bing Webmaster Tools](https://www.bing.com/webmasters)
- [ ] Lighthouse audit (`npx lighthouse https://rxr-performance.ro --view`)
- [ ] Schimbare URL `rxr-performance.ro` → `rxr-performance.ro` in canonical-uri ramase (cateva pagini inca au varianta fara cratima)
- [ ] Compresie imagini (WebP) pentru orice imagine reala adaugata in viitor

---

## 🤖 Note pentru Claude / dezvoltatori viitori

Vezi [`CLAUDE.md`](./CLAUDE.md) pentru context complet despre proiect, conventii, si arhitectura interna.

---

**Made with ❤️ in Cluj-Napoca**
