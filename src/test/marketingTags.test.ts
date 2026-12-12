import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("confirmed GTM container and consent", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    window.dataLayer = [];
    document.querySelectorAll('script[src*="googletagmanager"], script[src*="facebook"]').forEach((script) => script.remove());
    Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
    Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
  });

  it("uses GTM ownership for the confirmed GA4 property before any direct tag can load", async () => {
    await import("@/lib/marketingTags");
    const { isGa4Configured, isGa4GtmMode } = await import("@/lib/ga4");
    expect(isGa4Configured()).toBe(true);
    expect(isGa4GtmMode()).toBe(true);
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(0);
  });

  it("does not load the container before permission or after rejection", async () => {
    const { setMarketingConsent } = await import("@/lib/marketingTags");
    const { saveChoices } = await import("@/lib/consent");
    setMarketingConsent(true, true);
    saveChoices({ analytics: "denied", advertising: "denied" });
    setMarketingConsent(true, true);
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(0);
  });

  it("loads GTM-W96PCWBF exactly once after analytics acceptance", async () => {
    const { setMarketingConsent } = await import("@/lib/marketingTags");
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ analytics: "granted", advertising: "denied" });
    setMarketingConsent(false, true);
    setMarketingConsent(false, true);
    const scripts = document.querySelectorAll<HTMLScriptElement>('script[src*="googletagmanager"]');
    expect(scripts).toHaveLength(1);
    expect(scripts[0].src).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-W96PCWBF");
  });

  it("configures Pixel 2962610220768491 without a duplicate direct installation alongside GTM", async () => {
    const { setMarketingConsent, PROJECT_META_PIXEL_ID, marketingTagsConfigured } = await import("@/lib/marketingTags");
    const { saveChoices } = await import("@/lib/consent");
    expect(PROJECT_META_PIXEL_ID).toBe("2962610220768491");
    expect(marketingTagsConfigured.pixel).toBe(true);
    saveChoices({ analytics: "granted", advertising: "granted" });
    setMarketingConsent(true, true);
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(1);
    expect(document.querySelectorAll('script[src*="connect.facebook.net"]')).toHaveLength(0);
  });

  it("revokes a GTM-owned Pixel immediately when marketing permission is withdrawn", async () => {
    const { setMarketingConsent } = await import("@/lib/marketingTags");
    const { saveChoices } = await import("@/lib/consent");
    const fbq = vi.fn();
    vi.stubGlobal("fbq", fbq);
    saveChoices({ analytics: "granted", advertising: "granted" });
    setMarketingConsent(true, true);
    fbq.mockClear();
    saveChoices({ analytics: "granted", advertising: "denied" });
    setMarketingConsent(false, true);
    expect(fbq).toHaveBeenCalledWith("consent", "revoke");
    expect(fbq).not.toHaveBeenCalledWith("consent", "grant");
  });

  it("honours Global Privacy Control over saved acceptance", async () => {
    const { setMarketingConsent } = await import("@/lib/marketingTags");
    const { saveChoices } = await import("@/lib/consent");
    saveChoices({ analytics: "granted", advertising: "granted" });
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    setMarketingConsent(true, true);
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(0);
  });
});