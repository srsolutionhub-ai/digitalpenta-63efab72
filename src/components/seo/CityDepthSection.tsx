import { Building2, IndianRupee, Target, HelpCircle } from "lucide-react";
import { getCityDepth } from "@/data/cityDepth";

interface Props {
  /** Location slug (e.g. "mumbai"). Renders nothing when no depth layer exists. */
  citySlug: string;
  city: string;
  hideFaqs?: boolean;
  alreadyVisibleNotes?: string[];
}

/**
 * CityDepthSection — unique, city-specific substance for priority markets.
 *
 * Pure presentation, no data fetching, no charts: renders only when the city
 * has a hand-written depth record so the perf budget stays intact.
 */
export default function CityDepthSection({ citySlug, city, hideFaqs = false, alreadyVisibleNotes = [] }: Props) {
  const depth = getCityDepth(citySlug);
  if (!depth) return null;

  return (
    <section className="py-20 border-t border-border/20" aria-labelledby="city-depth-heading">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2
          id="city-depth-heading"
          className="font-display font-bold text-2xl md:text-3xl text-foreground mb-6"
        >
          Planning for the <span className="text-gradient">{city} market</span>
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-[15px]">
          {depth.marketNotes.filter((paragraph) => !alreadyVisibleNotes.some((visible) => visible.trim() === paragraph.trim())).map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>

        {/* Micro-markets — hyperlocal relevance signals */}
        {depth.districts.length > 0 && <div className="mt-10">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" /> Local market areas to consider in {city}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {depth.districts.map((d) => (
              <li
                key={d}
                className="text-xs text-muted-foreground px-3 py-2 rounded-full glass border border-border/20"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>}

        {/* Budget benchmarks */}
        {depth.budgets.length > 0 && <div className="mt-10">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-primary" /> Illustrative campaign planning ranges
          </h3>
          <div className="overflow-x-auto rounded-2xl glass border border-border/20">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Typical monthly digital marketing budget benchmarks in {city}
              </caption>
              <thead>
                <tr className="border-b border-border/20 text-xs uppercase tracking-wider text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-mono font-normal">Channel</th>
                  <th scope="col" className="px-4 py-3 font-mono font-normal">Typical monthly range</th>
                  <th scope="col" className="px-4 py-3 font-mono font-normal">Why</th>
                </tr>
              </thead>
              <tbody>
                {depth.budgets.map((b) => (
                  <tr key={b.channel} className="border-b border-border/10 last:border-0">
                    <th scope="row" className="px-4 py-3 font-display font-semibold text-foreground whitespace-nowrap">
                      {b.channel}
                    </th>
                    <td className="px-4 py-3 text-foreground whitespace-nowrap">{b.range}</td>
                    <td className="px-4 py-3 text-muted-foreground text-[13px]">{b.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-muted-foreground mt-3">
            Internal planning estimates, not measured local auction prices or a quotation.
            Media, management and production costs need separate scoping for your business.
          </p>
        </div>}

        {/* SERP reality — the honest competitive read */}
        <div className="mt-10 card-premium p-6">
          <h3 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Search-intent planning for {city}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{depth.serpReality}</p>
        </div>

        {/* City FAQs — long-tail + AEO capture */}
        {!hideFaqs && <div className="mt-10">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-primary" /> Questions to consider in {city}
          </h3>
          <div className="space-y-3">
            {depth.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl glass border border-border/20 p-5 open:border-primary/30 transition-colors"
              >
                <summary className="cursor-pointer list-none font-display font-semibold text-sm text-foreground marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>}
      </div>
    </section>
  );
}
