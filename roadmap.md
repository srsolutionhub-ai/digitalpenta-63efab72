# Roadmap — SEO Audit & City Expansion

## Confirmed tracking IDs — 12 Dec 2026
- [x] Configure the user-supplied GTM-W96PCWBF container through the existing consent-gated loader; verify rejection, acceptance, single loading and no direct GA4/Pixel duplicate.
- [x] Record the user-supplied GA4 Measurement ID G-12X1CHSLYF as a project default while preserving GTM as the only GA4 tag owner.
- Verification: 7 selected tests passed; current preview Accept loaded GTM-W96PCWBF once, produced zero direct GA4 script/request entries and no page exceptions. Earlier Reject testing produced no container request. No production publish or provider-event receipt verification.
- [ ] Configure and publish the Google tag and GA4 event tags inside GTM using G-12X1CHSLYF, then verify GA4 DebugView receipt. This requires the user's GTM account action/access.
- [x] Record the user-supplied Meta Pixel ID 2962610220768491 as the project default without adding a direct snippet or noscript image; preserve marketing-consent gating and GTM ownership.
- Meta ID verification: 8 selected tests passed, including the exact ID, no duplicate installation and immediate withdrawal. Current preview Reject sent no GTM/Meta requests; Accept all requested GTM-W96PCWBF once, with no direct Meta script, no Meta event request and no page exceptions. Build OK. Remote Meta tags and event receipt remain unverified; no production publish.
- [ ] Configure and publish Meta tags inside GTM using 2962610220768491, then verify Meta Test Events and dataset restrictions. Requires GTM account action/access and Meta Events Manager access; no enquiry or lead-volume guarantee.
- Publishing the website is not authorised by an ID reply.

## Requested completion — 4 Dec 2026
- [ ] Research, review and integrate 13 remaining guides: Kannauj, Bhadohi, Bhilwara, Belagavi, Sivakasi, Kottayam, Rourkela, Dibrugarh, Agra, Dehradun, Haridwar, Alwar and Bareilly; require 3,000 eligible words each.
- [ ] Run internal exact/near-duplicate checks, source review, sitemap/schema checks and mobile/desktop route verification; external plagiarism certification is not available from these checks.
- [ ] Rerun available SEO scanners and verify domain, client-count and schema corrections without changing unrelated items.
- [ ] Verify GTM-owned GA4/Meta wiring and consent; all three real IDs are now supplied, but live container setup and provider receipt still require account access/action. Do not guarantee enquiries.
- Earlier full-city depth and security work remain separate unfinished scopes; this request is for the named 13 guides, selected SEO findings and tracking setup.

## City expansion — requested completion (15 Nov 2026)
- [ ] Research and add at least 18 distinct Indian cities to reach 100 Indian location pages.
- [ ] Expand existing and new location pages to at least 3,000 substantive words each, with city-specific research and no spun copy.
- [ ] Check internal content overlap, unsupported claims, sources, readability and service-area accuracy.
- [ ] Preserve loading performance; verify routes, sitemap, robots, schemas, mobile layouts and enquiry paths.
- External plagiarism coverage is not verified by an internal duplicate check; do not claim a plagiarism-free guarantee or human authorship.
- Pilot implementation: Kanpur and Varanasi have sourced long-form guides, per-city downloads, contents navigation and contextual proposal links. Other city guides and the 18 additional routes remain unfinished; researched candidates are not published pages.
- Four independent research tasks are drafting the 18 additional cities; integrate only after sources, eligible word counts and originality checks are reviewed.
- Reviewed expansion: Morbi, Solapur, Erode, Karur, Guntur and Tirupati added (88 Indian / 93 total routes; 8 qualifying guides). Twelve further city routes and remaining existing long-form guides are still open.
- QA for these six new cities: 12 desktop/mobile checks passed, proposal links and hub links verified, self-canonicals use digitalpenta.app, 239 unique sitemap URLs; internal exact/near-paragraph checks found no matches. No publish.

## Security audit — 15 Nov 2026
- [x] Review the completed deep scan: arbitrary outbound website probes, caller-targeted PageSpeed requests and arbitrary-user role lookup remain open for investigation; do not claim them fixed.
- [ ] Investigate and carefully remediate the five production dependency advisories found in the initial check.
- [ ] Verify corrections; leaked-password protection remains dependent on the Supabase hosted setting and plan.

## Phase 1 — Research (evidence first)
- [x] Keyword research via Semrush (80+ keywords, India + US DBs) → `docs/seo/KEYWORD_RESEARCH_2026-10.md`
- [x] Domain snapshot: digitalpenta.lovable.app — no Semrush data yet (not indexed)
- [x] Page inventory via sub-agent: 360 public URLs, full SEO state per family

## Phase 2 — Audit findings (all fixed)
- [x] Unknown blog slugs rendered indexable placeholders → now noindex 404 view
- [x] Invalid location pages (EN + AR) had no SEO handling → now noindex + canonical to /locations
- [x] robots.txt: named bot groups bypassed wildcard Disallows → single wildcard group
- [x] Blog/Contact/About missing page-type schema → Blog, ContactPage, AboutPage nodes added
- [x] 8 blog articles thin (169–258 words) → expanded to ~700–950 words each, human style
- [x] Keyword gaps vs research → 6 new landing pages

## Phase 3 — Implementation
- [x] 6 new keyword LPs (growth-marketing-agency, pr-agency-delhi, seo-company-noida,
      branding-agency-delhi, online-reputation-management-india, email-marketing-services-india)
      with deepSections long-form content (~1,100 rendered words each)
- [x] KeywordLandingPage template: deepSections renderer added
- [x] Sitemap regenerated: 155 → 161 URLs; schema validation 26/26 passed

## Phase 4 — Verification (evidence)
- [x] tsgo clean, build OK
- [x] Playwright: new LPs render correct title/canonical/robots; blog+location 404s noindex; 0 page errors

## Phase 5 — Existing-page optimization per keyword research
- [x] Sub-service titles: "SEO Services Agency in India" → "SEO Services in India" (targets "seo services" 18.1k/mo)
- [x] Matrix SEO pages: "SEO company in {city}" variant woven into descriptions ("seo company in delhi" 3.6k/mo)

## Phase 6 — Premium graphics
- [x] 6 on-theme hero visuals generated (dark navy + purple, 75–99KB each) and wired into new LPs (desktop grid hero, eager LCP, width/height set)

## Phase 7 — Performance
- [x] Images lean (≤99KB); lazy-loading/chunking from earlier sprints intact; build OK

## Phase 8 — End-to-end QA
- [x] 18 routes × desktop + 4 × mobile 360px: 0 failures, 0 overflow, 1 H1 each, 8–14 schemas per page
- [x] LP hero image verified loading; screenshots captured
- [x] Console ref warnings traced to Lovable preview harness (click-to-edit), not app code — no app change needed

## Phase 9 — LP funnel upgrade (user feedback round)
- [x] LP template: serviceBreakdown (linked service cards), processSteps (90-day funnel), midCta, inline LpLeadForm (submit-lead pipeline, honeypot, attribution)
- [x] All 6 LPs: +1 deepSection each, service breakdown with real /services/ links, process funnel, mid-page CTA
- [x] Verified: 1,430–1,614 words/page (was ~1,100), 13 H2 sections, 12–13 internal service links, lead form fillable, hero img loads, 0 overflow desktop+360px, 0 page errors
- [x] Sitemap regenerated (161 URLs incl. all 6 LPs); robots.txt confirmed not blocking /lp/

## Standing constraints
- No publish unless asked. No fake claims/gamification; preserve confirmed real claims.
- Resend setup remains deferred; Google Search Console setup authorized on 2 Nov 2026 and GTM/GA4/Meta tracking setup explicitly requested on 4 Dec 2026.

## City expansion — Batch 2 continuation
- [x] Restore and integrate 48 city-specific content records and page introductions.
- [x] Verify registry coverage, service-area claims, internal links, sitemap and crawler rules.
- [x] Run data tests, schema checks and desktop/mobile route QA; record actual coverage and outstanding depth requirements.
- Verified coverage: 87 location pages (82 India, 5 MENA); Indian tiers 14 / 33 / 35. Sitemap: 233 URLs, no orphan city/service URLs.
- Browser QA: 48 new routes at 1280px and 360px (96 checks), one H1, self-canonicals, service links and zero page exceptions. Fixed Lottie module crash, Google Maps CSP source, long-name CTA wrapping and heading clipping.
- Remaining scope, not claimed complete: 100+ Indian cities, requested 30% metro coverage, 3,000+ substantive words per city (current rendered pages measured 1,269–1,371 words), independently sourced city research. No production publish or live ranking verification.

## Google Search Console — uploaded HTML verification
- [x] Link Google account and confirm the uploaded FILE token matches that account.
- [x] Serve the exact verification file and correct sitemap origin to the active published domain.
- [x] Publish with approval, confirm the live file, verify ownership, add property and submit sitemap.
- Google returned FILE verification success and siteOwner for https://digitalpenta.app/; sitemap submission returned HTTP 204. Live sitemap contains 233 same-origin URLs. Indexing is not established by submission.

## CRM Deep Investigation (24 Oct 2026)
- [x] Admin panel pages: investigate bugs, broken flows, RLS issues
- [x] Client panel: investigate bugs, broken flows, RLS issues
- [x] Backend: RLS policies, edge functions, data errors
- [x] Fix + improve all found issues
- [x] Verify build/typecheck; report

## Full-Platform Deep Investigation round 2 (24 Oct 2026)
- [x] Admin workflows: full lifecycle code audit (leads→deals→quotes→invoices→projects→reports)
- [x] Client workflows + admin↔client connections audit
- [x] Backend: edge functions, triggers, RLS, data integrity audit
- [x] Fix all confirmed issues
- [x] Final verification + report

## Current failing SEO findings
- [x] Correct homepage and shared entity URLs to the primary .app domain.
- [x] Align homepage client totals with the existing verified metrics record.
- [x] Remove unmatched review markup and share visible FAQ data with its schema.
- [x] Link the existing favicon; verify homepage head and FAQ behavior before recording fixes.
- Verification: 8 tests passed; schema 26/26; SEO checklist 0 errors (3 existing warnings); browser verified canonical, 8 FAQ answers, favicon HTTP 200, no page exceptions. Build OK. Not published; scanner verification pending.
