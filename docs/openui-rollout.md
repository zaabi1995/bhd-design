# BHD Group OpenUI implementation prompt

Act as the product designer, accessibility specialist and release engineer for BHD Group. Implement and verify a bilingual redesign of every owned public site and the ERP using [OpenUI](https://github.com/thesysdev/openui). Work from the actual repositories and live pages. Keep a per-route ledger with owner, source, deployment target, current problems, before and after evidence, test results, commit, deployed SHA and rollback. Mark anything unverified explicitly.

## 1. Establish coverage

Start with bhd.om's _companies.py, its English and Arabic sitemaps, the ERP tenant and router configuration, and the live domain inventory. Include the group, printing, BHD Digital, Tech Foundry, Hosn, Mithaq, Cardify, Splitty, Pinned, Dardasha, Reach Screens, Paper and Pen, Q+, Arabian CEO, CupsByAA and Alali. Discover active storefronts, booking, locations, account portals and authenticated subdomains. Reconcile redirects, DNS failures and source drift. Exclude client sites, archived snapshots, internal infrastructure and unrelated tenants. Confirm each site's production branch and delivery mechanism. Never replace local work.

## 2. Design from tasks

Capture representative desktop and mobile screens for each route. Walk through each journey with realistic test fixtures, identify where users get stuck, then implement fixes in the shared component layer and the relevant screens. Preserve each brand's identity, canonical URLs, structured data and conversion tracking. Use design.bhd.om tokens, licensed fonts and Font Awesome. Support RTL with logical spacing, mixed-language names, dates and amounts. Keep OMR precision at three decimals. Ensure readable contrast, visible keyboard focus, 44 px touch targets, reduced motion and useful empty, loading, offline, denied and retry states.

* ERP users need role-specific navigation, search, saved filters, clear document status, keyboard-efficient data entry, mobile lists, bulk previews and explicit confirmation. Cover quotations through payment, purchasing, stock, production, delivery, finance, HR, reporting, settings and customer portals. Preserve totals, audit logs, printing, permissions and tenant separation.
* Public visitors need to understand each offer, compare options and reach the relevant next step. Cover discovery, pricing, configuration, uploads, quotes, booking, checkout and support. Keep direct links and server-rendered content usable if JavaScript, the model or the CDN fails.

## 3. Apply OpenUI where it serves the task

Pin the reviewed runtime and use schema-defined components. For static content, compile verified data at build time. For assistant answers, render allowlisted components through host UI primitives. Start with Directory and Summary. Add comparisons, data tables, charts with accessible alternatives and form previews only when connected to real APIs. Validate field types, size, nesting, identifiers, URL destinations, actions and permissions. Retain a readable fallback during partial streams, parser failures and retries. Reject arbitrary markup, scripts and model-selected network calls. Never expose secrets, send customer records to a new provider, or permit a generated component to authorize a write. Use existing confirmation screens, server validation and idempotency for changes.

## 4. Verify and release

Test English and Arabic at 360, 390, 768, 1280 and 1440 px, keyboard-only and screen reader operation, 200% zoom, slow connections and long content. Compare screenshots, page weight and Core Web Vitals against baseline. Exercise signed-in and signed-out routes, role boundaries, validation, navigation history, duplicate submits and recovery. Run unit, integration, end-to-end, SEO and build checks. Use sandbox transactions. Fix regressions before moving to the next cohort.

Commit each reviewed scope separately. For ERP promote through develop, main and bhd-main in order, verify deploy.yml and the served build SHA. Never SSH deploy ERP. Use each public site's own deploy procedure, verify the served changes, and roll back only the affected release on failure. Report coverage as verified routes over inventoried routes per host. A shared asset being available does not establish adoption.
