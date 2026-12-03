import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getAllLocations } from "../src/data/locationData";
import { countEditorialWords, repeatedEditorialParagraphs, similarEditorialParagraphs } from "../src/lib/cityEditorialQuality";

// Run with bun scripts/audit-city-editorial.ts. Read-only: no source generation.
const locations = getAllLocations();
const texts: string[] = [];
const guideSlugs: string[] = [];
const rows = locations.map((city) => {
  const path = resolve("src/data/cityArticles", `${city.slug}.md`);
  const text = existsSync(path) ? readFileSync(path, "utf8") : "";
  if (text) { texts.push(text); guideSlugs.push(city.slug); }
  const words = countEditorialWords(text);
  return { slug: city.slug, region: city.region, editorialWords: words, completeDepth: words >= 3000 };
});
const duplicateParagraphs = repeatedEditorialParagraphs(texts);
const nearDuplicateParagraphs = similarEditorialParagraphs(texts).map((match) => ({
  firstCity: guideSlugs[match.firstArticle], secondCity: guideSlugs[match.secondArticle],
  similarity: match.similarity, excerpt: match.excerpt,
}));
console.log(JSON.stringify({
  scope: "Eligible long-form prose only; excludes reference appendix and link destinations. Not an external plagiarism check.",
  indianCities: rows.filter((row) => row.region === "india").length,
  totalCities: rows.length,
  completedGuides: rows.filter((row) => row.completeDepth).length,
  duplicateParagraphs,
  nearDuplicateParagraphs,
  rows,
}, null, 2));
if (process.argv.includes("--strict") && (rows.some((row) => !row.completeDepth) || duplicateParagraphs.length || nearDuplicateParagraphs.length)) {
  process.exitCode = 1;
}