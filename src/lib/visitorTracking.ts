/**
 * visitorTracking — consent-gated first-party audience tracking.
 *
 * Responsibilities:
 *   1. Stable `visitor_id` (localStorage) + `session_id` (sessionStorage)
 *   2. Visit counting → powers "Welcome back" + returning-hero personalization
 *   3. UTM / referrer / device / locale capture (first-touch preserved)
 *   4. Batched, keepalive delivery to the `track-visitor` edge function which
 *      writes visitor_profiles + visitor_interactions + analytics_events
 *
 * Nothing is sent until the visitor grants Analytics consent. Consent is
 * pushed in from CookiePreferenceModal via `setTrackingConsent()`.
 * Events fired before consent are buffered in memory and dropped on reject.
 */

import { getFirstTouchAttribution, getLastTouch } from "./attribution";
import { readChoice } from "./consent";

const VISITOR_KEY = "visitor_id";
const VISITOR_SIG_KEY = "visitor_sig";
const VISITS_KEY = "dp_visits_v1";
const FIRST_TOUCH_KEY = "dp_first_touch_v1";
const SESSION_KEY = "dp_session_v1";

const FN_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-visitor`;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

export interface VisitInfo {
  visitCount: number;
  isReturning: boolean;
  lastVisitAt: number | null;
  daysSinceLastVisit: number | null;
}

interface QueuedEvent {
  action: string;
  pageUrl: string;
  sessionId: string;
  data?: Record<string, unknown>;
  category?: string;
  label?: string;
  value?: number;
  ts: number;
}

interface FirstTouch {
  referrer: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landing: string;
  at: number;
}

const ls = {
  get(k: string): string | null {
    try { return localStorage.getItem(k); } catch { return null; }
  },
  set(k: string, v: string) {
    try { localStorage.setItem(k, v); } catch { /* noop */ }
  },
};

function uuid(): string {
  try { return crypto.randomUUID(); } catch { /* noop */ }
  return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getVisitorId(): string {
  if (readChoice("analytics") !== "granted") return "";
  let id = ls.get(VISITOR_KEY);
  if (!id) { id = uuid(); ls.set(VISITOR_KEY, id); }
  return id;
}

/** Server-issued proof that this browser owns its visitor id (needed to update the profile). */
export function getVisitorSig(): string | null {
  if (readChoice("analytics") !== "granted") return null;
  return ls.get(VISITOR_SIG_KEY);
}

export function getSessionId(): string {
  if (readChoice("analytics") !== "granted") return "";
  try {
    let s = sessionStorage.getItem(SESSION_KEY);
    if (!s) { s = uuid(); sessionStorage.setItem(SESSION_KEY, s); }
    return s;
  } catch { return "no-session"; }
}

function deviceType(): "mobile" | "tablet" | "desktop" {
  const w = window.innerWidth;
  if (/iPad|Tablet/i.test(navigator.userAgent) || (w >= 768 && w < 1024)) return "tablet";
  if (w < 768) return "mobile";
  return "desktop";
}

/* ── visit history (also used by hero personalization + welcome-back) ── */

interface VisitRecord { count: number; last: number }

function readVisits(): VisitRecord {
  try {
    const raw = JSON.parse(ls.get(VISITS_KEY) || "null");
    if (raw && typeof raw.count === "number") return raw as VisitRecord;
  } catch { /* noop */ }
  return { count: 0, last: 0 };
}

let cachedVisit: VisitInfo | null = null;

/** Increments the session-level visit counter exactly once per browser session. */
export function registerVisit(): VisitInfo {
  if (readChoice("analytics") !== "granted") return { visitCount: 0, isReturning: false, lastVisitAt: null, daysSinceLastVisit: null };
  if (cachedVisit) return cachedVisit;
  const prev = readVisits();
  let counted = false;
  try {
    counted = sessionStorage.getItem("dp_visit_counted") === "1";
    if (!counted) sessionStorage.setItem("dp_visit_counted", "1");
  } catch { /* noop */ }

  const nextCount = counted ? prev.count : prev.count + 1;
  if (!counted) ls.set(VISITS_KEY, JSON.stringify({ count: nextCount, last: Date.now() }));

  const days = prev.last ? Math.floor((Date.now() - prev.last) / 86_400_000) : null;
  cachedVisit = {
    visitCount: nextCount,
    isReturning: prev.count > 0,
    lastVisitAt: prev.last || null,
    daysSinceLastVisit: days,
  };
  return cachedVisit;
}

export function getVisitInfo(): VisitInfo {
  return cachedVisit ?? registerVisit();
}

function firstTouch(): FirstTouch {
  if (readChoice("analytics") !== "granted") return { referrer: "direct", landing: window.location.pathname, at: Date.now() };
  try {
    const raw = JSON.parse(ls.get(FIRST_TOUCH_KEY) || "null");
    if (raw?.at) return raw as FirstTouch;
  } catch { /* noop */ }
  const params = new URLSearchParams(window.location.search);
  const ft: FirstTouch = {
    referrer: document.referrer ? new URL(document.referrer).origin : "direct",
    utmSource: params.get("utm_source") ?? undefined,
    utmMedium: params.get("utm_medium") ?? undefined,
    utmCampaign: params.get("utm_campaign") ?? undefined,
    landing: window.location.pathname,
    at: Date.now(),
  };
  ls.set(FIRST_TOUCH_KEY, JSON.stringify(ft));
  return ft;
}

/** Derives soft interest tags from the pages a visitor browses. */
function interestsFromPath(path: string): string[] {
  const out: string[] = [];
  const p = path.toLowerCase();
  if (/seo/.test(p)) out.push("seo");
  if (/ppc|google-ads|ads/.test(p)) out.push("ppc");
  if (/social/.test(p)) out.push("social-media");
  if (/web-development|website|app/.test(p)) out.push("web-development");
  if (/ai-solutions|chatbot|automation/.test(p)) out.push("ai");
  if (/pricing|proposal|book-a-call|contact/.test(p)) out.push("high-intent");
  const city = p.match(/(delhi|mumbai|bangalore|pune|hyderabad|noida|gurgaon|lucknow|jaipur|kota|dubai|abu-dhabi|riyadh|doha|bahrain)/);
  if (city) out.push(`city:${city[1]}`);
  return out;
}

/** UTM term/content + ad click IDs + any search keyword visible in the referrer. */
function attributionExtras() {
  const first = getFirstTouchAttribution();
  const last = getLastTouch();
  const a = { ...first, ...last };
  const clickIds: Record<string, string> = {};
  ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "li_fat_id", "ttclid"].forEach((k) => { if (a[k]) clickIds[k] = a[k]; });
  let referrerTerm: string | undefined;
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref) referrerTerm = ref.searchParams.get("q") || ref.searchParams.get("p") || ref.searchParams.get("text") || undefined;
  } catch { /* noop */ }
  return {
    utmTerm: a.utm_term,
    utmContent: a.utm_content,
    clickIds,
    searchTerm: (a.utm_term || referrerTerm)?.slice(0, 200),
  };
}

/* ── queue + delivery ── */

let consented = false;
let started = Date.now();
let pageViewCount = 0;
const queue: QueuedEvent[] = [];
const interests = new Set<string>();
let flushTimer: ReturnType<typeof setTimeout> | null = null;

/* ── active engagement time (only while the tab is visible) ── */
let activeMs = 0;
let lastTick = Date.now();
let lastSentEngagedSec = 0;
let pageEnterTs = Date.now();
let currentPath = "";

function tickActive(): void {
  const now = Date.now();
  if (consented && document.visibilityState === "visible") activeMs += now - lastTick;
  lastTick = now;
}

/** Seconds of active (visible-tab) time not yet sent to the server. */
function engagedDelta(): number {
  tickActive();
  const total = Math.round(activeMs / 1000);
  const delta = Math.max(0, total - lastSentEngagedSec);
  lastSentEngagedSec = total;
  return delta;
}

function buildBody() {
  const ft = firstTouch();
  return JSON.stringify({
    visitorId: getVisitorId(),
    visitorSig: getVisitorSig(),
    sessionId: getSessionId(),
    events: queue.splice(0, queue.length),
    profile: {
      referrer: ft.referrer,
      utmSource: ft.utmSource,
      utmMedium: ft.utmMedium,
      utmCampaign: ft.utmCampaign,
      deviceType: deviceType(),
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      pageViews: pageViewCount,
      timeOnSite: Math.round((Date.now() - started) / 1000),
      engagedSeconds: engagedDelta(),
      interests: Array.from(interests),
      landingPage: ft.landing,
      lastPage: window.location.pathname,
      screen: `${window.screen.width}x${window.screen.height}`,
      visitNumber: getVisitInfo().visitCount,
      ...attributionExtras(),
      visitorType: interests.has("high-intent") ? "b2b_client" : undefined,
    },
  });
}

let inFlight = false;

function send(useBeacon = false) {
  // Send when there are events, or when ≥5s of new engaged time has piled up
  // (heartbeat flushes engagement even on pages with no clicks).
  const pendingEngaged = Math.round(activeMs / 1000) - lastSentEngagedSec;
  if (!consented || readChoice("analytics") !== "granted" || (queue.length === 0 && pendingEngaged < 5)) return;
  // One request at a time until this browser holds its signed id, so parallel
  // first requests can't be treated as an impostor. On unload we always send.
  if (inFlight && !useBeacon && !getVisitorSig()) { scheduleFlush(1500); return; }
  inFlight = true;
  const body = buildBody();
  const headers = {
    "Content-Type": "application/json",
    apikey: ANON_KEY,
    Authorization: `Bearer ${ANON_KEY}`,
  };
  void fetch(FN_URL, { method: "POST", headers, body, keepalive: true })
    .then((r) => r.json())
    .then((d: { visitor_sig?: string; visitor_id?: string; reset?: boolean }) => {
      if (!consented || readChoice("analytics") !== "granted") return;
      if (d?.visitor_id) ls.set(VISITOR_KEY, d.visitor_id); // server moved us to a fresh id
      if (d?.reset) {
        ls.set(VISITOR_KEY, uuid());
        try { localStorage.removeItem(VISITOR_SIG_KEY); } catch { /* noop */ }
      } else if (d?.visitor_sig) {
        ls.set(VISITOR_SIG_KEY, d.visitor_sig);
      }
    })
    .catch(() => { /* silent */ })
    .finally(() => { inFlight = false; });
}

function scheduleFlush(delay = 4000) {
  if (!consented) return;
  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = setTimeout(() => { flushTimer = null; send(); }, delay);
}

/** Queue only newly permitted events; refused activity is never replayed. */
export function queueVisitorEvent(
  action: string,
  opts: { data?: Record<string, unknown>; category?: string; label?: string; value?: number; pageUrl?: string } = {},
): void {
  if (typeof window === "undefined") return;
  if (!consented || readChoice("analytics") !== "granted") return;
  queue.push({
    action,
    pageUrl: opts.pageUrl ?? window.location.origin + window.location.pathname,
    sessionId: getSessionId(),
    ts: Date.now(),
    ...opts,
  });
  if (queue.length >= 12) send();
  else scheduleFlush();
}

/** Called by the cookie banner. Enables or permanently discards tracking. */
export function setTrackingConsent(granted: boolean): void {
  const previously = consented;
  consented = granted && readChoice("analytics") === "granted";
  if (!consented) {
    queue.length = 0;
    if (flushTimer) clearTimeout(flushTimer);
    activeMs = 0; lastSentEngagedSec = 0; pageViewCount = 0; interests.clear(); cachedVisit = null;
    for (const key of [VISITOR_KEY, VISITOR_SIG_KEY, VISITS_KEY, FIRST_TOUCH_KEY]) {
      try { localStorage.removeItem(key); } catch { /* noop */ }
    }
    try { sessionStorage.removeItem(SESSION_KEY); sessionStorage.removeItem("dp_visit_counted"); } catch { /* noop */ }
    return;
  }
  if (!previously) {
    started = Date.now(); lastTick = started; pageEnterTs = started;
    registerVisit(); firstTouch(); trackPagePath(window.location.pathname);
  }
  scheduleFlush(1200);
}

export function trackPagePath(path: string): void {
  if (!consented) { currentPath = path; pageEnterTs = Date.now(); return; }
  // Close out the previous page with the active seconds spent on it.
  if (currentPath && currentPath !== path) {
    tickActive();
    const secs = Math.min(Math.round((Date.now() - pageEnterTs) / 1000), 600);
    if (secs >= 2) {
      queueVisitorEvent("page_engagement", {
        // SPA navigation already changed the URL — attribute the time to the
        // page it was actually spent on, not the one just opened.
        pageUrl: currentPath,
        data: { page: currentPath, active_seconds: secs },
        value: secs,
      });
    }
  }
  currentPath = path;
  pageEnterTs = Date.now();
  pageViewCount += 1;
  interestsFromPath(path).forEach((i) => interests.add(i));
  scheduleFlush();
}

let booted = false;
/** One-shot bootstrap; safe to call repeatedly. */
export function initVisitorTracking(): void {
  if (booted || typeof window === "undefined") return;
  booted = true;
  started = Date.now();
  getVisitorId();
  firstTouch();
  const visit = registerVisit();

  queueVisitorEvent("session_start", {
    category: "session",
    label: visit.isReturning ? "returning" : "new",
    value: visit.visitCount,
    data: {
      visit_count: visit.visitCount,
      days_since_last_visit: visit.daysSinceLastVisit,
      screen: `${window.screen.width}x${window.screen.height}`,
    },
  });

  document.addEventListener("visibilitychange", () => {
    tickActive();
    if (document.visibilityState === "hidden") send(true);
  });
  window.addEventListener("pagehide", () => send(true));
  // Heartbeat every 30s so engaged time accumulates even on quiet pages.
  setInterval(() => {
    if (!consented || document.visibilityState !== "visible") return;
    tickActive();
    send();
  }, 30_000);
}
