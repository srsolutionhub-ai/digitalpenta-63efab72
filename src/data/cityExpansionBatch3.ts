import type { CityRegistryEntry } from "./cityRegistry";

export interface ResearchedCityEntry extends CityRegistryEntry {
  tagline: string;
  description: string;
  planningNote: string;
  sources: string[];
  faqs: { q: string; a: string }[];
}

/** Source-reviewed expansion. Tier 3 is an internal editorial group, not a census label.
 * Coordinates intentionally omitted until independently verified; no fictional branch.
 */
export const CITY_EXPANSION_BATCH3: ResearchedCityEntry[] = [
  {
    slug: "firozabad", city: "Firozabad", state: "Uttar Pradesh", tier: 3, lat: "", lng: "",
    industries: ["Glass Bangles", "Glass Articles", "Tableware"],
    localAngle: "Firozabad district administration describes glass manufacturing across bangles, containers and decorative articles.",
    tagline: "Clear glass assortments, carton quantities and custom development enquiries",
    description: "A Firozabad bangle assortment and a custom glass container require different buying information. Plan product-code catalogues, packing explanations and development enquiries that preserve quantities and approval questions through the sales handoff.",
    planningNote: "Record pieces and cartons explicitly instead of letting staff infer the sale unit. Packing photographs can explain an approved method, but neither an image nor a chatbot establishes food-contact suitability or damage-free delivery.",
    sources: ["https://firozabad.nic.in/economy/"],
    faqs: [
      { q: "Can wholesale bangles and custom bottles use the same website?", a: "Yes, when navigation makes the actual offer clear and different forms capture assortment requests versus development requirements. Their approval routes and product data should remain separate." },
      { q: "Should a glass catalogue guarantee safe arrival?", a: "Describe approved packing and applicable claims terms, not a guarantee that every consignment arrives without damage. Explain the records needed for a review and who handles it." },
      { q: "When is a glass trade portal worth considering?", a: "Consider it for recurring authorised quotation retrieval or reorder requests after product codes, quantity units and enquiry records are dependable. Occasional catalogue browsing rarely requires an installed app." },
    ],
  },
  {
    slug: "dindigul", city: "Dindigul", state: "Tamil Nadu", tier: 3, lat: "", lng: "",
    industries: ["Locks", "Wholesale Onions", "Groundnut Trade"],
    localAngle: "Dindigul district administration associates the town with locks and the city with onion and groundnut wholesale markets.",
    tagline: "Distinct lock sourcing and produce enquiry paths, with responsible technical review",
    description: "Dindigul lock supply and wholesale produce need different qualification records. Explore secure product enquiries, maintained lot information and sales stages that distinguish technical suitability from an availability discussion.",
    planningNote: "A lock photograph cannot establish security performance or compatibility, and a produce image cannot certify a lot. Keep sensitive key or installation information private; ask authorised staff to review the required product facts.",
    sources: ["https://dindigul.nic.in/about-district/"],
    faqs: [
      { q: "Can an uploaded lock photo produce instant suitability approval?", a: "No. It can support a securely handled review, but relevant measurements and application details may still be needed. Acknowledging receipt must not look like approval for a security setting." },
      { q: "Should a trader show an undated produce price?", a: "Use a maintained authorised offer or clearly dated contextual information. Explain quotation validity and the relevant lot; a market reference is not automatically the seller's final price." },
      { q: "Does produce advertising require immediate checkout?", a: "Not when staff need to assess quantity, packing, destination and availability. A clear enquiry route and accountable response may suit the operation better." },
    ],
  },
  {
    slug: "kolhapur", city: "Kolhapur", state: "Maharashtra", tier: 3, lat: "", lng: "",
    industries: ["Foundries", "Engineering", "Kolhapuri Footwear"],
    localAngle: "Kolhapur's district economy page describes foundries, engineering and chappal production; these are district-level contexts.",
    tagline: "Drawing-controlled industrial RFQs and a separate footwear buying experience",
    description: "Kolhapur foundry procurement and footwear shopping need different evidence. Plan capability pages and private drawing exchange for industrial buyers, alongside readable sizing, product details and wholesale assortment handling for footwear.",
    planningNote: "An engineering enquiry should retain its drawing revision; a footwear request should preserve the selected size and assortment. Regional craft descriptions do not certify a seller's provenance, and a capability range does not approve every component.",
    sources: ["https://kolhapur.gov.in/en/economy/", "https://kolhapur.gov.in/en/kolhapuri-chappal/"],
    faqs: [
      { q: "Can a foundry publish customer component photographs?", a: "Confirm rights and confidentiality first, remove sensitive markings and avoid implying unauthorised endorsement. A generic approved component example may communicate capability without exposing a buyer's design." },
      { q: "Does a Kolhapuri craft description establish product provenance?", a: "No. It supplies regional context, while each seller must substantiate its own materials, origin and certification claims. Familiar terminology is not item-level evidence." },
      { q: "Should casting and footwear requests share one pipeline?", a: "They can share CRM software, but separate stages or conditional workflows preserve technical drawing review versus assortment and branding approval. Do not erase those distinctions in reporting." },
    ],
  },
  {
    slug: "cuttack", city: "Cuttack", state: "Odisha", tier: 3, lat: "", lng: "",
    industries: ["Silver Filigree", "Craft Retail", "Corporate Gifting"],
    localAngle: "Cuttack district's handicraft page and Odisha State Museum describe silver filigree craft.",
    tagline: "Fine-detail catalogues and traceable commission approvals for filigree businesses",
    description: "For Cuttack filigree sellers, product inspection and commissioned gifting are different journeys. Explore material-conscious product descriptions, mobile shopping and controlled design approvals without turning regional craft heritage into an unsupported purity claim.",
    planningNote: "Distinguish ready items from commissioned designs before payment. Give gifting enquiries their own quantity, artwork and packaging review, and retain the exact design version approved by the buyer.",
    sources: ["https://cuttack.odisha.gov.in/en/tourism/handicraft", "https://odishamuseum.nic.in/?q=node%2F96"],
    faqs: [
      { q: "Can every filigree product use one material claim?", a: "No. Regional craft descriptions do not substantiate an individual item's composition. Maintain specific records for materials, finish and any certification, including partner-supplied goods." },
      { q: "Should commissioned gifts use ordinary checkout?", a: "Only if the actual offer can be honoured without further design or feasibility decisions. Otherwise explain the enquiry, approval and commercial commitment steps." },
      { q: "Does a Cuttack craft seller need a mobile app?", a: "Not by default. An accessible mobile website can support discovery and many purchases. An app or portal needs a recurring task, realistic adoption and maintenance ownership." },
    ],
  },
  {
    slug: "morbi", city: "Morbi", state: "Gujarat", tier: 3, lat: "", lng: "",
    industries: ["Ceramics", "Wall Clocks", "Trade Catalogues"],
    localAngle: "Morbi district administration identifies ceramics and wall clocks as local industries.",
    tagline: "Ceramic specifications and clock catalogues, with separate buying journeys",
    description: "A Morbi ceramic collection and a clock assortment need different enquiry details. Explore product-led SEO, mobile catalogues and sales workflows that preserve the selected size, finish or model instead of sending sales an unidentified image.",
    planningNote: "Start with one maintained range and test how its product reference moves from a mobile shortlist into clarification, sampling and an approved quotation. Regional industry recognition does not substantiate an individual supplier's product claims.",
    sources: ["https://morbi.nic.in/history/", "https://dcmsme.gov.in/dips/2016-17/DIPS-MORBI%20%202016-17%2030062016.pdf"],
    faqs: [
      { q: "Should every Morbi tile finish have a separate search page?", a: "Only when it offers distinct specifications, imagery and commercial information. Otherwise use explicit variant selection on a maintained product page and carry the selected reference into the enquiry." },
      { q: "Can clock and ceramic ranges share a catalogue?", a: "They can share corporate navigation when the business supplies both, but clock model and packing questions differ from ceramic surface and sample questions. Separate their forms and sales qualification." },
      { q: "Does Morbi coverage imply a local Digital Penta office?", a: "No. This page describes a service area served remotely from our New Delhi headquarters, not a staffed Morbi branch or a local client case study." },
    ],
  },
  {
    slug: "solapur", city: "Solapur", state: "Maharashtra", tier: 3, lat: "", lng: "",
    industries: ["Terry Towels", "Chaddars", "Grey Fabrics"],
    localAngle: "Historical MSME documents identify Solapur's towel, chaddar and grey-fabric cluster.",
    tagline: "Textile enquiries that retain dimensions, sample decisions and reorder references",
    description: "Solapur textile marketing should distinguish a consumer towel purchase from a wholesale chaddar assortment or a grey-fabric specification. Plan searchable product information, sample-request handling and repeat-order records around the actual offer.",
    planningNote: "Use approved dimensions, composition and units, then connect sample feedback with quotation revisions. The official cluster profile is historical district context, not a current factory count or proof of any supplier's certification.",
    sources: ["https://dcmsme.gov.in/dips/DIPS%20Solapur.pdf", "https://www.dcmsme.gov.in/schemes/Final%20Agenda%2031st%2019.10.12(JDC).pdf"],
    faqs: [
      { q: "Should Solapur towel pages include GSM?", a: "Include it when verified and relevant, with units and context. GSM describes mass per unit area and must not be confused with finished piece weight. Dimensions, composition and sample review still matter." },
      { q: "Can chaddar retail and grey-fabric sourcing use one form?", a: "A common entry point can reveal different questions. Retail shoppers should not need a technical dossier, while fabric procurement needs an appropriate specification route and separate CRM qualification." },
      { q: "What should a textile reorder retain?", a: "Keep the approved product, specification revision, assortment and packing reference. A request to repeat an order still needs current price, availability and commercial approval." },
    ],
  },
  {
    slug: "erode", city: "Erode", state: "Tamil Nadu", tier: 3, lat: "", lng: "",
    industries: ["Turmeric Trade", "Textiles", "Agricultural Enterprise"],
    localAngle: "Erode's District Industries Centre identifies turmeric and textiles in the district economy.",
    tagline: "Separate digital sourcing paths for turmeric lots and textile specifications",
    description: "Turmeric enquiries need product-form and lot context; fabric enquiries need composition and construction clarity. Erode businesses can plan distinct search pages, conditional forms and quotation follow-up without mixing those commercial decisions.",
    planningNote: "Keep a lot report attached to its actual sample or consignment, and a textile approval attached to its specification revision. District-level recognition never establishes an individual business's GI authorisation or product test results.",
    sources: ["https://erode.nic.in/district-industries-centre/", "https://erode.nic.in/handlooms-erode/"],
    faqs: [
      { q: "Can an Erode supplier use one laboratory report for all turmeric stock?", a: "Only describe the coverage the report supports. Identify its sample or lot and ask qualified staff what remains valid. Regional reputation cannot replace product-specific documentation." },
      { q: "Should an Erode fabric trader call itself a manufacturer for SEO?", a: "No. Explain the real trading, sourcing or manufacturing role and any partner involvement. Search wording must not imply an owned production operation that does not exist." },
      { q: "Are separate turmeric and textile websites necessary?", a: "Not automatically. One maintained website can provide distinct navigation, specifications and enquiry routes; a second domain adds responsibilities and needs a genuine business reason." },
    ],
  },
  {
    slug: "karur", city: "Karur", state: "Tamil Nadu", tier: 3, lat: "", lng: "",
    industries: ["Home Textiles", "Export Development", "Merchandising"],
    localAngle: "Tamil Nadu's Karur district export action plan includes home textiles.",
    tagline: "Home textile development briefs, controlled samples and buyer document workflows",
    description: "For Karur home textile businesses, a collection image is only the start of a sourcing discussion. Explore specification-led catalogues, secure technical-pack exchange and CRM records that keep development, sample approval and quotation versions connected.",
    planningNote: "Decide which product data is public and which buyer-owned designs remain private. Publish certification claims only for their verified entity, facility and scope; the district export plan does not certify individual exporters.",
    sources: ["https://www.msmeonline.tn.gov.in/deap/pdf/014.pdf", "https://karur.nic.in/departments/district-industries-centre/"],
    faqs: [
      { q: "Can a Karur exporter publish customer samples in its portfolio?", a: "Only with authorisation for the intended use. Removing a logo does not establish the right to publish a confidential design or technical development." },
      { q: "Should overseas buyers receive instant custom textile quotations?", a: "Only where an approved maintained offer supports that request. Bespoke development normally needs specification and feasibility review; acknowledgement is not price or production approval." },
      { q: "When is a buyer portal more useful than a new website?", a: "Prioritise public discovery if buyers cannot understand the range. A controlled portal may address a larger problem when existing buyers repeatedly lose track of approved technical revisions." },
    ],
  },
  {
    slug: "guntur", city: "Guntur", state: "Andhra Pradesh", tier: 3, lat: "", lng: "",
    industries: ["Chilli Trade", "Agricultural Supply", "Wholesale"],
    localAngle: "Guntur district's ODOP page identifies chillies; current and historical district boundaries differ.",
    tagline: "Chilli trade discovery grounded in lot documents and clear supplier roles",
    description: "Guntur chilli sourcing needs more than a colourful product photograph. Plan useful product-form pages, lot-document requests and sample-to-quotation workflows, while keeping trading, processing and manufacturing claims accurately separated.",
    planningNote: "Specify the actual warehouse and office geography rather than treating older district statistics as current city measures. Validate enquiry suitability with the commercial team before increasing acquisition or automating follow-up.",
    sources: ["https://guntur.ap.gov.in/odop2024/", "https://guntur.ap.gov.in/about-district/"],
    faqs: [
      { q: "Should a Guntur chilli trader advertise as a manufacturer?", a: "Only if it performs and can substantiate that activity. Trading, brokering, packing and processing are not interchangeable; the approved role should agree across pages, ads and business profiles." },
      { q: "Does every chilli supplier need live online prices?", a: "No. A documented quotation process may be more accurate when lot, specification and quantity change the offer. Explain what authorised staff must confirm." },
      { q: "Is a buyer app the right first investment for a trader?", a: "Base the decision on recurring work. A mobile website, dependable routing and consistent quotation records may solve the immediate problem without adding app maintenance." },
    ],
  },
  {
    slug: "tirupati", city: "Tirupati", state: "Andhra Pradesh", tier: 3, lat: "", lng: "",
    industries: ["Accommodation", "Visitor Services", "Transport Coordination"],
    localAngle: "Tirupati district tourism pages distinguish Tirumala and Tirupati destinations.",
    tagline: "Visitor service journeys with clear room, transfer and confirmation boundaries",
    description: "A Tirupati room request, transfer enquiry and official pilgrimage arrangement are different decisions. Plan accurate service pages, mobile arrival information and CRM follow-up that distinguish requested, reviewed and confirmed services.",
    planningNote: "Private service advertisements must not imply official endorsement or guaranteed religious access. Verify the precise destination and operating conditions, and keep room availability separate from a sales enquiry status.",
    sources: ["https://tirupati.ap.gov.in/tourism/", "https://tirupati.ap.gov.in/religious-tourism/"],
    faqs: [
      { q: "Can a Tirupati hotel promise temple access with a room?", a: "It must not imply authority it lacks. Separate private room confirmation from independently administered religious arrangements, and have qualified staff review package claims." },
      { q: "Is instant online booking essential?", a: "Not when staff need to review availability or requirements. Use an accurately labelled availability request and dependable follow-up instead of an interface that falsely appears to confirm a reservation." },
      { q: "Can rooms and transfers share a dashboard?", a: "They can share an overview, but room requests, confirmed stays and assigned transfers need separate outcome definitions. Related records are not several independent completed sales." },
    ],
  },
];