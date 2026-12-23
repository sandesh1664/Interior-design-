export type Service = {
  slug: string;
  title: string;
  short: string;
  text: string;
  scope: string[];
  image?: string;
  alt: string;
  group: "Homes" | "Commerce" | "Craft & delivery";
};

export const services: Service[] = [
  { slug: "residential", group: "Homes", title: "Luxury residential interiors", short: "Whole-home design with a single, coherent voice.",
    text: "Complete homes composed as one sequence — from the arrival hall to the most private room — so that material, light and proportion speak consistently throughout.",
    scope: ["Lifestyle brief and concept", "Full-home space planning", "Material and lighting design", "Furniture, art and styling"],
    image: "/images/abudhabi.jpg", alt: "Family living room with linen seating, bronze screen and views over mangroves" },
  { slug: "villas", group: "Homes", title: "Modern villa design", short: "Double-height calm, garden to majlis.",
    text: "Villas where inside and outside are designed together: deep thresholds against the sun, framed gardens and water, and rooms scaled for both family life and formal hosting.",
    scope: ["Architecture and interior coordination", "Indoor–outdoor transitions", "Majlis and family zoning", "Landscape interface"],
    image: "/images/hero.jpg", alt: "Double-height villa living room with travertine wall and reflecting pool" },
  { slug: "penthouses", group: "Homes", title: "Penthouse interiors", short: "Skyline living, composed for evening.",
    text: "High-rise residences designed around the horizon. We control reflection and glare, layer warm light for after dusk and choose pieces low enough to leave the view uninterrupted.",
    scope: ["View-led planning", "Layered evening lighting", "Terrace design", "Tower management approvals"],
    image: "/images/penthouse.jpg", alt: "Penthouse lounge at blue hour with fireplace and city skyline" },
  { slug: "apartments", group: "Homes", title: "Contemporary apartments", short: "Precise joinery, generous feeling.",
    text: "Intelligent apartments where every millimetre earns its place — concealed storage, adaptable rooms and a quiet palette that lets compact plans feel expansive.",
    scope: ["Built-in joinery", "Flexible room planning", "Kitchen and bathroom renewal", "Rental-ready options"],
    image: "/images/suite.jpg", alt: "Bedroom with fluted timber wall and warm cove lighting" },
  { slug: "commercial", group: "Commerce", title: "Commercial interiors", short: "Showrooms and client spaces that sell quietly.",
    text: "Retail, showroom and client-facing environments where the architecture frames the offer and the visitor's route is choreographed rather than signposted.",
    scope: ["Brand-led spatial concept", "Visitor journey", "Display and counter design", "Fit-out documentation"],
    image: "/images/kitchen.jpg", alt: "Showroom kitchen with book-matched marble island" },
  { slug: "hospitality", group: "Commerce", title: "Hospitality & restaurant design", short: "Atmosphere engineered for return visits.",
    text: "Dining rooms, lounges and hotel spaces that balance theatre with operations — acoustics, service routes and light levels that move gracefully from lunch to late evening.",
    scope: ["Concept and narrative", "Operational and back-of-house planning", "Acoustic and lighting design", "Bespoke banquettes and tables"],
    image: "/images/restaurant.jpg", alt: "Vaulted restaurant with curved velvet banquettes and amber pendants" },
  { slug: "offices", group: "Commerce", title: "Office & workspace interiors", short: "Workplaces with the composure of a home.",
    text: "Executive floors and studios that support focus and conversation alike, using daylight, acoustic softness and honest materials to make time at work feel considered.",
    scope: ["Workplace strategy", "Executive and client suites", "Acoustic treatment", "Technology integration"],
    image: "/images/director.jpg", alt: "Walnut office behind black-framed glass" },
  { slug: "interior-architecture", group: "Craft & delivery", title: "Interior architecture", short: "Reshaping volume, openings and light.",
    text: "When a layout is the problem, finishes cannot solve it. We move walls, raise openings, redesign stairs and ceilings, and coordinate the structure and services that make it possible.",
    scope: ["Structural coordination", "Stair, ceiling and opening design", "MEP coordination", "Authority drawing packages"],
    image: "/images/exterior.jpg", alt: "Desert-modern villa entrance with tall timber pivot door and water channel" },
  { slug: "space-planning", group: "Craft & delivery", title: "Space planning", short: "The drawing that decides everything.",
    text: "Test-fits and furniture plans that study movement, privacy, sightlines and storage before a single item is bought. Available as a focused, standalone study.",
    scope: ["Measured survey", "Two to three layout options", "Furniture and circulation plans", "Feasibility notes"],
    alt: "Architectural floor plan drawing" },
  { slug: "bespoke", group: "Craft & delivery", title: "Bespoke furniture & styling", short: "Pieces that exist only in your rooms.",
    text: "Tables, seating, screens and cabinetry designed by the studio and made with specialist workshops, then dressed with textiles, ceramics and art.",
    scope: ["Furniture design and prototypes", "Workshop supervision", "Textile and rug commissions", "Art curation and styling"],
    image: "/images/lounge-warm.jpg", alt: "Cream armchair and travertine side table against clay plaster" },
  { slug: "turnkey", group: "Craft & delivery", title: "Turnkey interior solutions", short: "One contract from concept to keys.",
    text: "Design, approvals, procurement, fit-out and installation under one point of responsibility, with a clear programme and regular site reporting.",
    scope: ["Budget and programme control", "Contractor tendering and management", "Procurement and logistics", "Snagging and handover"],
    image: "/images/family-dining.jpg", alt: "Completed dining space and kitchen" },
];

export const serviceTitles = services.map((s) => s.title);
