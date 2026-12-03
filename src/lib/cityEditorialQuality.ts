/** Remove Markdown-only syntax and the reference appendix from eligible prose. */
export function eligibleEditorialText(text: string): string {
  return text.split(/^##\s+(?:\d+\.?\s+)?(?:(?:Official|Research)\s+)?(?:Sources?|References)\b/im)[0]
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/^#{1,6}\s+/gm, "");
}

/** Count reader-visible prose; references and link destinations cannot pad depth. */
export function countEditorialWords(text: string): number {
  return (eligibleEditorialText(text).match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? []).length;
}

export function meetsCityPageDepth(text: string): boolean {
  return countEditorialWords(text) >= 3000;
}

export function repeatedEditorialParagraphs(texts: string[]): string[] {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  for (const text of texts) {
    for (const paragraph of eligibleEditorialText(text).split(/\n\s*\n/)) {
      const normalized = paragraph.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
      if (countEditorialWords(normalized) < 30) continue;
      if (seen.has(normalized)) repeated.add(normalized);
      seen.add(normalized);
    }
  }
  return [...repeated];
}

/** Flag substantial near-copies for editorial review; not plagiarism certification. */
export function similarEditorialParagraphs(texts: string[], threshold = 0.8) {
  const paragraphs = texts.flatMap((text, articleIndex) =>
    eligibleEditorialText(text).split(/\n\s*\n/).flatMap((paragraph) => {
      const words = paragraph.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
      if (words.length < 60) return [];
      const shingles = new Set(words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(" ")));
      return [{ articleIndex, paragraph, shingles }];
    }));
  const matches: { firstArticle: number; secondArticle: number; similarity: number; excerpt: string }[] = [];
  for (let index = 0; index < paragraphs.length; index++) {
    const first = paragraphs[index];
    for (const second of paragraphs.slice(index + 1)) {
      if (first.articleIndex === second.articleIndex) continue;
      let intersection = 0;
      for (const shingle of first.shingles) if (second.shingles.has(shingle)) intersection++;
      const union = first.shingles.size + second.shingles.size - intersection;
      const similarity = union ? intersection / union : 0;
      if (similarity >= threshold) matches.push({ firstArticle: first.articleIndex, secondArticle: second.articleIndex, similarity, excerpt: first.paragraph.slice(0, 160) });
    }
  }
  return matches;
}