import { describe, expect, it } from "vitest";
import { getGeoRegion } from "@/data/geoRegions";

describe("City state geography", () => {
  it("resolves registry cities to their actual state instead of a country-only fallback", () => {
    expect(getGeoRegion("kanpur", "India")).toBe("IN-UP");
    expect(getGeoRegion("coimbatore", "India")).toBe("IN-TN");
    expect(getGeoRegion("guwahati", "India")).toBe("IN-AS");
  });
  it("preserves known MENA regions and honest unknown fallback", () => {
    expect(getGeoRegion("dubai", "UAE")).toBe("AE-DU");
    expect(getGeoRegion("not-a-city", "India")).toBe("IN");
  });
});