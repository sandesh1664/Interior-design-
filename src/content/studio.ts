/**
 * Everything company-specific lives here. Values marked "placeholder" must be
 * replaced with verified information before launch.
 */
export const studio = {
  name: "Sarab", // working brand name — check trademark availability
  descriptor: "Interior Design Studio",
  philosophy: "Thoughtful interior design for modern living in the UAE.",
  email: "studio@yourdomain.ae", // placeholder
  phone: "+971 0 000 0000", // placeholder
  address: "Studio address to be added", // placeholder
  hours: "Sunday to Thursday · hours to be confirmed", // placeholder
  socials: [
    // replace with the studio's own profile URLs
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const;

export const emirates = [
  { name: "Dubai", note: "Villas, towers and hospitality: community guidelines and building approvals are planned into the programme from the first week." },
  { name: "Abu Dhabi", note: "Waterfront and island homes, where glare, salt air and privacy shape the material palette." },
  { name: "Sharjah", note: "Family residences and cultural settings that call for restraint, proportion and generous reception rooms." },
  { name: "Ajman", note: "Coastal apartments and villas designed for durability and daylight." },
  { name: "Ras Al Khaimah", note: "Mountain and sea retreats where stone, timber and landscape lead." },
  { name: "Fujairah", note: "East-coast homes and resorts orientated to morning light and breeze." },
  { name: "Umm Al Quwain", note: "Quiet shoreline properties with an unhurried, natural character." },
];

export const process = [
  { title: "Listen", text: "A private conversation about how you live, host and work. We record rituals as carefully as room requirements.", output: "Lifestyle brief", image: "/images/detail-coffee.jpg" },
  { title: "Study", text: "Site survey, sun paths, structure and services. We learn what the building will allow and where it can be persuaded.", output: "Site & feasibility study", image: "/images/detail-ghaf.jpg" },
  { title: "Compose", text: "Plans and spatial sequences come first: thresholds, sightlines and proportion before any finish is chosen.", output: "Concept & space plan", image: "/images/detail-travertine.jpg" },
  { title: "Materialise", text: "Stone, timber, metal and textile are assembled as physical samples and judged in the light of the actual site.", output: "Material library & 3D views", image: "/images/detail-marble.jpg" },
  { title: "Detail", text: "Joinery, lighting and bespoke pieces are drawn to the millimetre and coordinated for authority approvals.", output: "Construction & joinery drawings", image: "/images/detail-screen.jpg" },
  { title: "Deliver", text: "Procurement, site supervision, installation and styling, until the last object is where it belongs.", output: "Handover & care guide", image: "/images/detail-lamp.jpg" },
];

export const principles = [
  { title: "Architecture before ornament", text: "We resolve volume, light and circulation first. Decoration can only be as good as the room that holds it." },
  { title: "Materials that age well", text: "Stone, solid timber, unlacquered metals and natural fibres, chosen to gain character in the Gulf climate." },
  { title: "Designed for the culture of hosting", text: "Majlis, family and private zones are planned with care for privacy, welcome and ceremony." },
  { title: "One accountable team", text: "Design, drawings, procurement and site coordination held together so intent survives construction." },
];

