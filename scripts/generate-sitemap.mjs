#!/usr/bin/env node
/**
 * Phase 1 audit upgrade — sitemap.xml generator.
 *
 * Emits public/sitemap.xml from the live source-of-truth data files
 * (matrixData + matrixIntents + locationData + subServiceData) so we never
 * drift between routes and what's submitted to Google.
 *
 * Usage:  node scripts/generate-sitemap.mjs
 * Wired:  package.json → "build:sitemap" (run before vite build)
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const SITE = "https://digitalpenta.app";

// --- Lightweight TS source loader ---------------------------------------
// We import the matrix data files directly. To avoid pulling in a TS toolchain
// we parse them as text and extract the slug arrays. This keeps the generator
// dependency-free and hot-reload safe.
function readSlugs(filePath, regex) {
  const src = fs.readFileSync(filePath, "utf8");
  const out = [];
  let m;
  while ((m = regex.exec(src)) !== null) out.push(m[1]);
  return out;
}

const matrixSrc = path.join(ROOT, "src/data/matrixData.ts");
const intentSrc = path.join(ROOT, "src/data/matrixIntents.ts");

// Match `slug: "value"` entries (services + cities + intents share this shape).
function extractAfter(src, marker) {
  const i = src.indexOf(marker);
  if (i === -1) return "";
  return src.slice(i);
}

const matrixText = fs.readFileSync(matrixSrc, "utf8");
const services = [...extractAfter(matrixText, "MATRIX_SERVICES").matchAll(/slug:\s*"([^"]+)"/g)]
  .slice(0, 5).map(m => m[1]);
const cities = [...extractAfter(matrixText, "MATRIX_CITIES").matchAll(/slug:\s*"([^"]+)"/g)]
  .map(m => m[1]);

const intentText = fs.readFileSync(intentSrc, "utf8");
const intents = [];
const intentBlocks = intentText.split(/\{\s*slug:/).slice(1);
for (const block of intentBlocks) {
  const slugMatch = block.match(/^\s*"([^"]+)"/);
  const appliesMatch = block.match(/appliesTo\?:\s*string\[\];?/) ? null
    : block.match(/appliesTo:\s*\[([^\]]*)\]/);
  if (!slugMatch) continue;
  const slug = slugMatch[1];
  let appliesTo;
  if (appliesMatch) {
    appliesTo = [...appliesMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1]);
  }
  intents.push({ slug, appliesTo });
}

// --- URL plan -----------------------------------------------------------
const urls = [];
function add(loc, priority = "0.6", changefreq = "weekly") {
  // No <lastmod>: we have no authoritative per-page change timestamp, and a
  // build-time date would be a false signal that Google learns to ignore.
  urls.push({ loc: `${SITE}${loc}`, priority, changefreq });
}

// Static
[
  ["/", "1.0", "daily"],
  ["/about", "0.8"],
  ["/contact", "0.8"],
  ["/get-proposal", "0.8"],
  ["/book-a-call", "0.8"],
  ["/portfolio", "0.7"],
  ["/blog", "0.7", "daily"],
  ["/sitemap", "0.5"],
  ["/manifesto", "0.6"],
  ["/trust", "0.5"],
  ["/roadmap", "0.5"],
  ["/resources", "0.7"],
  ["/pricing-calculator", "0.8"],
  ["/tools", "0.8"],
  ["/proposal-builder", "0.8"],
  ["/tools/seo-audit", "0.8"],
  ["/tools/growth-score", "0.8"],
  ["/tools/ad-copy", "0.8"],
  ["/tools/meta-tags", "0.8"],
  ["/tools/blog-outline", "0.8"],
  ["/tools/competitor-xray", "0.8"],
  ["/tools/roi-predictor", "0.8"],
  ["/privacy", "0.3", "yearly"],
  ["/terms", "0.3", "yearly"],
].forEach(([u, p, cf]) => add(u, p, cf));

// Service hubs
["digital-marketing", "public-relations", "development", "ai-solutions", "automation"]
  .forEach(s => add(`/services/${s}`, "0.9"));

// City × Service matrix.
// Intent-tier URLs (/:service/:city/:intent) are intentionally excluded: they
// canonicalise to the parent city page, so advertising them here would ask
// Google to crawl ~150 URLs that consolidate elsewhere.
for (const svc of services) {
  for (const city of cities) {
    add(`/${svc}/${city}`, "0.8");
  }
}


// Locations — read full set directly from locationData.ts so we include
// every location page (not only the 5 in the matrix). Without this the
// /locations/* pages for Pune, Hyderabad, Noida, etc. never reach Google.
const locationSrc = path.join(ROOT, "src/data/locationData.ts");
const locationText = fs.readFileSync(locationSrc, "utf8");
// Tier-2/3 cities live in a separate data file (built from the registry).
const tier23Src = path.join(ROOT, "src/data/locationDataTier23.ts");
const tier23Text = fs.existsSync(tier23Src) ? fs.readFileSync(tier23Src, "utf8") : "";
// locationDataTier23 builds entries via build("slug", ...) calls.
const tier23Slugs = [...tier23Text.matchAll(/build\(\s*"([a-z-]+)"/g)].map(m => m[1]);
const batch2Text = fs.readFileSync(path.join(ROOT, "src/data/cityDepthBatch2.ts"), "utf8");
const batch2Slugs = [...batch2Text.matchAll(/slug:\s*"([a-z-]+)"/g)].map(m => m[1]);
const batch3Text = fs.readFileSync(path.join(ROOT, "src/data/cityExpansionBatch3.ts"), "utf8");
const batch3Slugs = [...batch3Text.matchAll(/slug:\s*"([a-z-]+)"/g)].map(m => m[1]);
const locationSlugs = [...locationText.matchAll(/slug:\s*"([a-z-]+)"/g)]
  .map(m => m[1])
  .concat(tier23Slugs)
  .concat(batch2Slugs)
  .concat(batch3Slugs)
  // dedupe (multiple slug:"..." per record, we want unique top-level entries)
  .filter((v, i, arr) => arr.indexOf(v) === i);
// Locations hub — the crawlable index that links every city page.
add(`/locations`, "0.9");
for (const slug of locationSlugs) {
  add(`/locations/${slug}`, "0.85");
}

// Arabic mirrors for Middle-East cities
for (const slug of ["dubai", "abu-dhabi", "riyadh", "doha", "bahrain"]) {
  add(`/ar/locations/${slug}`, "0.7");
}
add(`/ar`, "0.6");

// Industries — one page per key in industryData.
const industrySrc = path.join(ROOT, "src/data/industryData.ts");
const industryText = fs.readFileSync(industrySrc, "utf8");
const industrySlugs = [...industryText.matchAll(/^\s+"([a-z-]+)":\s*\{/gm)].map(m => m[1]);
for (const slug of industrySlugs) add(`/industries/${slug}`, "0.75");

// Sub-service pages — /services/:category/:subService
const subSrc = path.join(ROOT, "src/data/subServiceData.ts");
const subText = fs.readFileSync(subSrc, "utf8");
// Records are shaped `{ category: "…", slug: "…" }` — pair them in order.
const subPairs = [...subText.matchAll(/category:\s*"([a-z-]+)",\s*\n\s*slug:\s*"([a-z0-9-]+)"/g)];
for (const [, cat, slug] of subPairs) add(`/services/${cat}/${slug}`, "0.75");

// Keyword landing pages — /lp/:keyword
const kwSrc = path.join(ROOT, "src/data/keywordLandingData.ts");
const kwText = fs.readFileSync(kwSrc, "utf8");
const kwSlugs = [...kwText.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map(m => m[1]);
for (const slug of kwSlugs) add(`/lp/${slug}`, "0.75");

// Blog articles — extracted from BlogArticle.tsx article map
const blogSrc = path.join(ROOT, "src/pages/BlogArticle.tsx");
const blogText = fs.readFileSync(blogSrc, "utf8");
const blogSlugs = [...blogText.matchAll(/^\s+"([a-z0-9-]+)":\s*\{/gm)].map(m => m[1]);
for (const slug of blogSlugs) add(`/blog/${slug}`, "0.7");

// --- Emit ---------------------------------------------------------------
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(u =>
    `  <url><loc>${u.loc}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  ),
  "</urlset>",
  "",
].join("\n");

const outPath = path.join(ROOT, "public/sitemap.xml");
fs.writeFileSync(outPath, xml, "utf8");

console.log(`✓ Generated sitemap with ${urls.length} URLs → public/sitemap.xml`);
console.log(`  • Services: ${services.length}  Cities: ${cities.length}  Intents: ${intents.length}`);
