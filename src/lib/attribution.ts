/**
 * URL-parameter attribution (UTM + ad click IDs).
 *
 * Captured once on app boot, before SPA navigation strips the query string.
 *  - last touch  → sessionStorage "dp_utm"      (current visit)
 *  - first touch → localStorage  "dp_attr_first" (first ever tracked visit, 90 days)
 * submitLead() reads these so every enquiry carries its campaign source.
 */
import { readChoice } from "./consent";

export const ATTRIBUTION_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
  "gclid", "gbraid", "wbraid", "fbclid", "msclkid", "li_fat_id", "ttclid", "ref",
] as const;

const LAST_KEY = "dp_utm";
const FIRST_KEY = "dp_attr_first";
const FIRST_TTL_MS = 90 * 24 * 60 * 60 * 1000;

export type Attribution = Record<string, string>;
const CLICK_KEYS = new Set(["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "li_fat_id", "ttclid"]);

function permittedAttribution(value: Attribution): Attribution {
  if (readChoice("advertising") === "granted") return value;
  if (readChoice("analytics") !== "granted") return {};
  return Object.fromEntries(Object.entries(value).filter(([key]) => !CLICK_KEYS.has(key)));
}

export function clearAttribution(): void {
  try {
    const last = permittedAttribution(JSON.parse(sessionStorage.getItem(LAST_KEY) || "{}"));
    const first = permittedAttribution(JSON.parse(localStorage.getItem(FIRST_KEY) || "{}"));
    if (Object.keys(last).length) sessionStorage.setItem(LAST_KEY, JSON.stringify(last)); else sessionStorage.removeItem(LAST_KEY);
    if (Object.keys(first).length) localStorage.setItem(FIRST_KEY, JSON.stringify(first)); else localStorage.removeItem(FIRST_KEY);
  } catch { /* Storage can be unavailable. */ }
}

export function captureAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  clearAttribution();
  const analytics = readChoice("analytics") === "granted";
  const advertising = readChoice("advertising") === "granted";
  if (!analytics && !advertising) return null;
  try {
    const p = new URLSearchParams(window.location.search);
    const found: Attribution = {};
    ATTRIBUTION_KEYS.forEach((k) => {
      if (CLICK_KEYS.has(k) && !advertising) return;
      const v = p.get(k);
      if (v) found[k] = v.slice(0, 200);
    });
    if (!Object.keys(found).length) return null;
    found.landing_path = window.location.pathname;
    found.referrer = document.referrer ? new URL(document.referrer).origin : "";
    found.captured_at = new Date().toISOString();
    sessionStorage.setItem(LAST_KEY, JSON.stringify(found));

    const firstRaw = localStorage.getItem(FIRST_KEY);
    const first = firstRaw ? JSON.parse(firstRaw) : null;
    if (!first || Date.now() - Date.parse(first.captured_at) > FIRST_TTL_MS) {
      localStorage.setItem(FIRST_KEY, JSON.stringify(found));
    }
    return found;
  } catch {
    return null;
  }
}

export function getLastTouch(): Attribution {
  try { return permittedAttribution(JSON.parse(sessionStorage.getItem(LAST_KEY) || "{}")); } catch { return {}; }
}

export function getFirstTouchAttribution(): Attribution {
  try {
    const first = JSON.parse(localStorage.getItem(FIRST_KEY) || "{}");
    if (!first.captured_at || Date.now() - Date.parse(first.captured_at) > FIRST_TTL_MS) return {};
    return permittedAttribution(first);
  } catch { return {}; }
}
