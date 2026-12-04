# Architecture rules

- Keep voice Lottie rendering in one lazy-loaded component so global page loading remains lightweight.
- Keep city editorial batches separate from the shared location renderer; only registry cities with editorial records become public routes, preventing empty city pages.
- Load long-form city guides through per-city Markdown imports in a lazy renderer so unrelated city prose does not inflate initial page downloads.
- Gate new city records on a reviewed per-city guide and source references; editorial QA counts eligible prose and flags substantial near-copies so URL and reference padding cannot pass the depth requirement.
- Represent remote city coverage as Service areaServed rather than fictional LocalBusiness branches; agency identity and verified HQ remain sitewide.
- Share homepage FAQ records between the accordion and route schema so answers cannot drift; keep route-specific FAQ markup out of the static sitewide head.
- Use the shared consent module for per-purpose permission and cross-tab changes; establish GTM ownership before direct tag setters so a single container owns GA4/Meta and refused events are never replayed.