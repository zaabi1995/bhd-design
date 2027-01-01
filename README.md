# bhd-design

Shared design system of **BHD Group**. Hosted at **https://design.bhd.om/**.

## About BHD Group

**BHD Group** (legal name: **Bin Haider Darwish LLC**, Commercial Registration 1334733) is a family-owned Omani group in Muscat, founded in 1894. It holds ISO 9001:2015 (certificate BHD/QMS/2026/001), ISO/IEC 27001:2022 (certificate BHD/ISMS/2026/001) and a Riyada SME card.

The companies and products of the group, as [bhd.om](https://bhd.om/companies/) lists them:

| Name | Site | What it does |
|---|---|---|
| **BHD Printing & Designing** | [bhdoman.com](https://bhdoman.com/) | Commercial printer in Muscat: digital and large format printing, packaging, cups and stickers. |
| **BHD Digital & Technology** | [bhd.om/tech](https://bhd.om/tech/) | Parent technology company: ERP, software, systems integration and applied AI in live operations, with Tech Foundry as its AI lab. |
| **Tech Foundry** | [bhd.om/tf](https://bhd.om/tf/) | Applied AI lab of BHD Digital & Technology: AI agents, workflow automation, product incubation, Dardasha, and PACE. |
| **Hosn** | [hosn.om](https://hosn.om/) | Air-gapped, Arabic-first AI deployed on hardware the institution owns, with private on-premise models, local control and a permanent licence. |
| **Mithaq** | [mithaq.om](https://mithaq.om/) | Bilingual Arabic and English board management software, deployable on cloud or fully on-premise. |
| **Cardify** | [cardify.om](https://cardify.om/) | Digital and printed business cards with a built-in card scanner, QR vCard, and Apple and Google Wallet passes. |
| **Splitty** | [splitty.om](https://splitty.om/) | Group expense splitting for trips and shared homes in 52 languages, with one shared kitty, live balances and one payment each to settle. |
| **Pinned** | [bhd.om/pinned](https://bhd.om/pinned/) | macOS menu bar app for what a connection is really doing: live speed, which app is using it, latency under load, and a data cap on your billing cycle. |
| **Dardasha** | [dardasha.om](https://dardasha.om/) | WhatsApp Business platform: a multi-number shared inbox, bulk campaigns and a REST API. |
| **Paper & Pen** | [paperandpen.om](https://paperandpen.om/) | Cloud invoicing and ERP software: invoicing is free for up to 3 users, accounting, inventory and HR are paid modules. Available in five languages. |
| **Q+** | [qplus.om](https://qplus.om/) | Business operating system for service shops in Oman: a live queue, quick sale and payments, automatic VAT, loyalty and an owner view, from a phone. |
| **arabian.ceo** | [arabian.ceo](https://arabian.ceo/) | Profiles, companies, appointments and curated lists of business leaders across the Arab world, plus Instagram growth with clear pricing. |
| **Cups by AA** | [cupsbyaa.com](https://cupsbyaa.com/) | Custom printed paper cups for cafés, restaurants and events, with orders from 20 pieces and delivery across Oman. |
| **Alali Investment** | [alali.om](https://alali.om/) | Trading and supply company in Oman for equipment, procurement and special projects across defence, energy, aviation, ICT and infrastructure. |

CEO: **Ali Adnan Haider Darwish**. Head office: BHD Tower, Ground Floor, Bousher, Muscat, Sultanate of Oman (P.O. Box 2237, P.C. 133). Phone, WhatsApp and contact form: [bhd.om/contact](https://bhd.om/contact/).

The site of a client, [AlMaha Marble](https://almahamarble.om), uses this design system too. It is not a company of the group.

## What lives here

| File | URL | Purpose |
|---|---|---|
| `src/tokens.css` | `/tokens.css` | Semantic CSS variables, light + dark. Required. Products of other companies load it too, so its values stay. |
| `src/themes/` | `/themes/bhd.css`, `/themes/bhd-printing.css`, `/themes/bhd-designing.css`, `/themes/bhd-digital.css` | The colours, typefaces and logo of one company. Load it after `tokens.css`. The other names are Tailwind themes only. |
| `src/tw.js` | `/tw.js` | The same themes for a Tailwind page: `<script src="https://design.bhd.om/tw.js" data-brand="bhd"></script>`. |
| `src/logos/` | `/logos/` | Logos of BHD Group, BHD Printing & Designing, BHD Designing and BHD Digital & Technology, in colour and in white. |
| `src/brand.html` | `/brand.html` | The logos, colours and typefaces of the three companies, and where the brand guideline is. |
| `src/dark-mode.js` | `/dark-mode.js` | Pre-DOM theme init script. Exposes `BHDTheme.set/toggle/current`. |
| `src/rtl.css` | `/rtl.css` | Logical-property utilities for non-Tailwind projects. |
| `src/cmdk.js` + `cmdk.css` | `/cmdk.js`, `/cmdk.css` | Cmd+K command palette, vanilla. |
| `src/cmdk.jsx` | `/cmdk.jsx` | React variant of the palette. |
| `src/skeleton.css` | `/skeleton.css` | Skeleton loaders + empty-state pattern. |
| `src/interactions.css` + `interactions.js` | `/interactions.css`, `/interactions.js` | Accessible tactile, action, confirmation, upload, receipt, ticket, stamp, signature, scroll, and foil patterns. |
| `src/sfx.js` | `/sfx.js` | Optional UISFX semantic sound adapter. Silent by default with persistent user preference. |
| `src/patterns.html` | `/patterns.html` | Live interaction reference and accessibility behavior. |
| `src/icons.html` + `icons.css` + `icons.js` | `/icons.html` | Search, preview, copy, and download interface for 138,668 licensed design elements. |
| `src/icons-client.js` | `/icons-client.js` | Framework-neutral `<bhd-icon>` web component and shared asset URL resolver. |
| `src/icons/data/` | `/icons/data/` | Search catalogs for Lucide, technology, cloud, Twemoji, BHD Mood, and the full Koboyo hand-drawn collection. |
| `src/icons/sets/` | `/icons/sets/` | Git-managed conventional SVG collections. The hand-drawn payload is mirrored on the VPS. |
| `src/vendor/uisfx.js` | `/vendor/uisfx.js` | Pinned UISFX 0.4.0 browser runtime, MIT. Generated sound is CC0. |
| `src/currency.css` + `currency.js` | `/currency.css`, `/currency.js` | Canonical OMR display, official Rial sign on the LEFT, 3 decimals, bidi-safe. |
| `src/omr.svg` | `/omr.svg` | Official Omani Rial sign (CBO 2025), single path, `fill="currentColor"`. |
| `src/admin-shell.html` | `/admin-shell.html` | Clone-and-edit starter for admin surfaces. |
| `src/favicon.svg` + `favicon.ico`, `apple-touch-icon.png`, `og.jpg`, `og.png` | `/favicon.svg`, `/og.jpg` | Icon and share picture of BHD Group, from the Kit of the guideline. |
| (VPS only) | `/fa/v7.2.0/` | Self-hosted FontAwesome 7.2. Core `fontawesome.min.css` first, then `light`/`solid`/`brands`. Never `all.css`. |
| `src/index.html` | `/` | Docs + live demos. |

## Quick start

```html
<link rel="stylesheet" href="https://design.bhd.om/tokens.css">
<link rel="stylesheet" href="https://design.bhd.om/themes/bhd.css">
<link rel="stylesheet" href="https://design.bhd.om/cmdk.css">
<link rel="stylesheet" href="https://design.bhd.om/interactions.css">
<script src="https://design.bhd.om/interactions.js" defer></script>
<script src="https://design.bhd.om/dark-mode.js"></script>

<html lang="en" dir="ltr" data-bhd-theme-mode="light">
```

For Arabic: `<html lang="ar" dir="rtl">`. Tokens enforce `letter-spacing: 0` on Arabic globally (HARD RULE, 24 May 2026).

To add optional interface sound, load `<script type="module" src="https://design.bhd.om/sfx.js"></script>` and provide a user-controlled element with `data-bhd-sound-toggle`. Sound is a supplement to visible and ARIA feedback, never the only status signal.

To use the shared icon library without copying assets into a product repository:

```html
<script src="https://design.bhd.om/icons-client.js?v=2" defer></script>
<bhd-icon name="search"></bhd-icon>
<bhd-icon source="drawn" name="a-3d-printer" label="3D printer"></bhd-icon>
```

## Brand values

The brand guideline is on the Drive in `BHD/BHD/01-Brand/Brand-Guidelines`, for code in `~/claude/tools/brand-system`. This repository only applies it.

`scripts/brand/` holds the web files of the three companies, copied from the Kit of the guideline. When the guideline changes, copy them again (the commands are at the top of `scripts/brand/__init__.py`) and run `npm run build:hub && npm run build:tokens`. Never edit `tw.js`, `themes/` or `tokens.json` by hand.

## Deploy

```bash
bash deploy/deploy.sh           # rsync src/ to /www/wwwroot/design.bhd.om/
bash deploy/deploy.sh --setup   # also (re)install nginx vhost + reload
```

Reuses the apex `*.bhd.om` wildcard CF Origin cert at `/www/server/panel/vhost/cert/bhd.om/`, valid through 2041-01-09. No per-deploy cert work.

The 133,464 hand-drawn SVG files are intentionally excluded from Git and preserved by the main rsync deployment. To rebuild that VPS-only mirror:

```bash
BHD_DRAWN_OUTPUT=/path/to/staging npm run mirror:drawn-icons
rsync -az /path/to/staging/ root@147.93.20.54:/www/wwwroot/design.bhd.om/icons/sets/drawn/
```

Run `npm run vendor:icons` to regenerate the 5,204 Git-managed SVG files and their conventional catalog.

## Portfolio rollout

Phase 1 (this package): foundation. Done.
Phase 2 (next): port projects on top of it. See the rollout table on the live site.

## Source

Pattern inventory lifted from Metronic v9.4.12 (KeenThemes, proprietary, licensed via Ali's purchase). BHD-Group adaptation: colours and typefaces of the brand guideline, Arabic letter-spacing guard, logical-property RTL convention, BHD-specific layout sizes.

## Bilingual OpenUI directory

Use Node 22 or newer. Run `npm ci` and `npm run build:directory`. The build compiles a Directory statement from the public company records with the OpenUI parser, checks the round trip and HTTPS URLs, then ships only the browser control and its data. Keep scripts/portfolio.json and the table at the top of this page in sync with bhd.om's _companies.py. Embed a real fallback link with data-bhd-directory and defer the compiled script after that link. For a strict same-origin policy, distribute a content-hashed copy with the host release.

Each build writes a new `src/openui-directory.<hash>.js` and changes nothing else. Take the newest one for a site of BHD Group, BHD Printing & Designing or BHD Digital & Technology. `src/openui-directory.js` is the old look: mithaq.om and dardasha.om load that name from here.

The [implementation prompt](docs/openui-rollout.md) covers the portfolio inventory, task flows, ERP constraints, tests and staged releases.
