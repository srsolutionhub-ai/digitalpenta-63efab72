import { describe, expect, it } from "vitest";
import { countEditorialWords, meetsCityPageDepth, repeatedEditorialParagraphs, similarEditorialParagraphs } from "@/lib/cityEditorialQuality";
import kanpur from "@/data/cityArticles/kanpur.md?raw";
import varanasi from "@/data/cityArticles/varanasi.md?raw";

const cityGuides = import.meta.glob<string>("../data/cityArticles/*.md", { query: "?raw", import: "default", eager: true });

describe("City editorial integrity", () => {
  it("requires the requested minimum of 3,000 page words", () => {
    expect(meetsCityPageDepth(Array(2999).fill("business").join(" "))).toBe(false);
    expect(meetsCityPageDepth(Array(3000).fill("business").join(" "))).toBe(true);
  });

  it("does not use references or link destinations to inflate depth", () => {
    expect(countEditorialWords("[Buyer guide](https://example.com/long/path)\n\n## Sources\n" + Array(4000).fill("reference").join(" "))).toBe(2);
    expect(meetsCityPageDepth(Array(2999).fill("business").join(" ") + "\n\n## Sources\nsource source")).toBe(false);
    expect(countEditorialWords("Buyer guide\n\n## 15. Sources and limits\n" + Array(4000).fill("reference").join(" "))).toBe(2);
  });

  it("detects repeated substantial paragraphs", () => {
    const paragraph = Array(35).fill("A buyer needs approved product information").join(" ");
    expect(repeatedEditorialParagraphs([paragraph, paragraph.toUpperCase()])).toHaveLength(1);
  });

  it("flags a long city-name-swapped paragraph instead of treating it as original", () => {
    const paragraph = "Kanpur " + Array.from({ length: 75 }, (_, index) => `word${index}`).join(" ");
    expect(similarEditorialParagraphs([paragraph, paragraph.replace("Kanpur", "Morbi")])).toHaveLength(1);
    expect(similarEditorialParagraphs([paragraph, Array(80).fill("entirely different guidance").join(" ")])).toEqual([]);
  });

  it("does not repeat full paragraphs between the two pilot guides", () => {
    expect(repeatedEditorialParagraphs([kanpur, varanasi])).toEqual([]);
    expect(similarEditorialParagraphs([kanpur, varanasi])).toEqual([]);
    expect(meetsCityPageDepth(kanpur)).toBe(true);
    expect(meetsCityPageDepth(varanasi)).toBe(true);
  });

  for (const [path, guide] of Object.entries(cityGuides)) {
    it(`${path} meets the 3,000 substantive-word requirement`, () => {
      expect(countEditorialWords(guide)).toBeGreaterThanOrEqual(3000);
    });
  }

  it("keeps all published guides free of repeated and near-copied substantial paragraphs", () => {
    expect(repeatedEditorialParagraphs(Object.values(cityGuides))).toEqual([]);
    expect(similarEditorialParagraphs(Object.values(cityGuides))).toEqual([]);
  });
});