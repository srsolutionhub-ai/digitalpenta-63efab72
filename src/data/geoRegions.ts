import { getCityRegistryEntry } from "./cityRegistry";

/**
 * ISO 3166-2 region codes per city page — used for geo.region / geo.placename
 * meta tags, which help search engines resolve a page to a physical area for
 * city-name and IP/region-based local queries.
 */
export const CITY_GEO_REGION: Record<string, string> = {
  delhi: "IN-DL",
  mumbai: "IN-MH",
  bangalore: "IN-KA",
  pune: "IN-MH",
  hyderabad: "IN-TG",
  noida: "IN-UP",
  gurgaon: "IN-HR",
  lucknow: "IN-UP",
  jaipur: "IN-RJ",
  kota: "IN-RJ",
  dubai: "AE-DU",
  "abu-dhabi": "AE-AZ",
  riyadh: "SA-01",
  doha: "QA-DA",
  bahrain: "BH-13",
};

export const COUNTRY_FALLBACK_REGION: Record<string, string> = {
  India: "IN",
  UAE: "AE",
  "Saudi Arabia": "SA",
  Qatar: "QA",
  Bahrain: "BH",
};

const INDIAN_STATE_CODES: Record<string, string> = {
  Delhi: "IN-DL", Maharashtra: "IN-MH", Karnataka: "IN-KA", Telangana: "IN-TG",
  "Tamil Nadu": "IN-TN", "West Bengal": "IN-WB", Gujarat: "IN-GJ",
  "Uttar Pradesh": "IN-UP", Haryana: "IN-HR", Chandigarh: "IN-CH", Punjab: "IN-PB",
  Rajasthan: "IN-RJ", "Madhya Pradesh": "IN-MP", Chhattisgarh: "IN-CT",
  Uttarakhand: "IN-UT", "Himachal Pradesh": "IN-HP", Kerala: "IN-KL",
  "Andhra Pradesh": "IN-AP", Odisha: "IN-OR", Bihar: "IN-BR", Jharkhand: "IN-JH", Assam: "IN-AS",
};

export function getGeoRegion(slug: string, country: string): string {
  const registry = country === "India" ? getCityRegistryEntry(slug) : undefined;
  const stateCode = registry ? INDIAN_STATE_CODES[registry.state] : undefined;
  return CITY_GEO_REGION[slug] ?? stateCode ?? COUNTRY_FALLBACK_REGION[country] ?? "IN";
}
