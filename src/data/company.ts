export interface ClientEntry {
  id: number;
  name: string;
  location: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  activities: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface ProjectVisualItem {
  id: string;
  title: string;
  category:
    | "Structural Steel Fabrication"
    | "Industrial Steel Buildings"
    | "Steel Erection"
    | "Construction Works"
    | "Industrial Infrastructure";
  description: string;
  scopeHighlights: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Steel Fabrication"
    | "Structural Steel"
    | "Industrial Construction"
    | "Factory Buildings"
    | "Steel Erection"
    | "Engineering Works";
  caption: string;
  image: string;
  imageAlt: string;
}

/**
 * Central production domain configuration.
 * Set NEXT_PUBLIC_SITE_URL in your deployment environment (e.g. .env.local)
 * before deploying to production. No domain is hardcoded or fabricated.
 */
export const siteConfig = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  companyName: "Sri Murugan Engineering Company",
  brandName: "SMEC",
  gstin: "33ALXPV6726G12E",
  heroHeading: "Engineering Strength. Building Excellence.",
  heroSubheading:
    "Delivering engineering, heavy steel fabrication, erection and construction solutions with a commitment to quality and precision.",
  address: {
    street: "No.38, Priyanka Nagar, Pattunoolchatram",
    locality: "Sriperumbudur Taluk, Kanchipuram Dist.",
    postalCode: "602 105",
    region: "Tamil Nadu",
    country: "IN",
    full: "No.38, Priyanka Nagar, Pattunoolchatram, Sriperumbudur Taluk, Kanchipuram Dist., Pin - 602 105.",
  },
  googleMapsUrl: "https://share.google/fkAQurme9XJveLdBC",
  whatsapp: {
    display: "+91 90422 95427",
    digits: "919042295427",
    baseUrl: "https://wa.me/919042295427",
    defaultMessage:
      "Hello Sri Murugan Engineering Company, I would like to enquire about your engineering and fabrication services.",
  },
  secondaryPhoneDisplay: "+91 63836 41804",
  secondaryPhoneHref: "tel:+916383641804",
  primaryPhoneHref: "tel:+919042295427",
  emails: ["smec6685@gmail.com", "vinoth6685@gmail.com"] as const,
  coreServicesList: [
    "Heavy Steel Fabrication & Erection",
    "Engineering",
    "Construction",
    "Contracts",
  ] as const,
  logo: {
    src: "/images/brand/smec-logo.png",
    alt: "Sri Murugan Engineering Company (SMEC) Official Logo",
    width: 1347,
    height: 1167,
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.whatsapp.defaultMessage;
  return `${siteConfig.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "/clients" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const servicesData: ServiceItem[] = [
  {
    id: "heavy-steel-fabrication",
    slug: "heavy-steel-fabrication",
    title: "Heavy Steel Fabrication",
    shortTitle: "Heavy Steel Fabrication",
    tagline: "Precision-built structural steel members for industrial facilities.",
    description:
      "Sri Murugan Engineering Company executes heavy structural steel fabrication tailored for industrial plants, manufacturing bays, and utility structures. Every beam, column, truss, and plate assembly is fabricated with careful dimensional alignment and clean welding practices.",
    activities: [
      "Built-up I-beams, box columns, and heavy plate girders",
      "Roof trusses, crane girders, purlins, and bracing systems",
      "Custom industrial platforms, walkways, staircases, and support frames",
      "Surface preparation, primer application, and protective coating",
    ],
    deliverables: [
      "Shop-fabricated structural assemblies ready for site erection",
      "Dimensional checking and weld joint visual inspection",
      "Coordinated material staging and sequenced dispatch",
    ],
    image: "/images/industrial/heavy-steel-fabrication.jpg",
    imageAlt:
      "Heavy structural steel I-beams and fabricated assemblies inside an industrial fabrication bay",
  },
  {
    id: "steel-erection",
    slug: "steel-erection",
    title: "Steel Erection",
    shortTitle: "Steel Erection",
    tagline: "Safe, disciplined structural steel erection at industrial sites.",
    description:
      "Our site erection teams handle the lifting, alignment, bolting, and final securing of structural steel frameworks across active industrial and manufacturing zones, maintaining strict focus on site safety and schedule discipline.",
    activities: [
      "Erection of primary steel columns, rafters, and long-span roof trusses",
      "High-strength bolting, plumbing, alignment, and torquing",
      "Purlin, girt, sag rod, and industrial roof sheeting installation",
      "Mezzanine decks, equipment support structures, and pipe racks",
    ],
    deliverables: [
      "Methodical crane-assisted lifting and structural alignment",
      "Full PPE compliance and elevated-work safety discipline",
      "Coordinated handover aligned with civil and utility schedules",
    ],
    image: "/images/industrial/steel-erection-site.jpg",
    imageAlt:
      "Structural steel erectors working safely on elevated steel portal frames at an industrial site",
  },
  {
    id: "engineering-services",
    slug: "engineering-services",
    title: "Engineering Services",
    shortTitle: "Engineering Services",
    tagline: "Practical engineering coordination from concept to site execution.",
    description:
      "SMEC provides practical engineering support bridging structural requirements, fabrication detailing, and on-site constructability so industrial projects move smoothly from drawings to finished steelwork and civil structures.",
    activities: [
      "Site measurements, structural layout verification, and anchor bolt checking",
      "Fabrication sequence planning and bill-of-material coordination",
      "Technical liaison with client engineers and project consultants",
      "Retrofit, expansion, and structural strengthening coordination",
    ],
    deliverables: [
      "Constructability-focused execution planning",
      "Clear coordination between civil plinths and steel superstructures",
      "Responsive on-site technical supervision",
    ],
    image: "/images/industrial/structural-engineering.jpg",
    imageAlt:
      "Engineers reviewing structural fabrication drawings at an industrial steel construction site",
  },
  {
    id: "construction",
    slug: "construction",
    title: "Construction",
    shortTitle: "Construction",
    tagline: "Reliable civil and industrial building construction execution.",
    description:
      "We undertake industrial and commercial construction works covering foundations, reinforced concrete substructures, masonry, industrial flooring, and integrated factory buildings built to support demanding operational environments.",
    activities: [
      "Industrial foundations, column pedestals, and anchor bolt grouting",
      "Factory sheds, warehouse civil enclosures, and utility rooms",
      "Masonry, plastering, industrial plinths, and equipment foundations",
      "Site civil improvements, drainage channels, and perimeter works",
    ],
    deliverables: [
      "Integrated civil and structural readiness for plant setup",
      "Consistent workmanship across concrete and masonry scopes",
      "Clean site housekeeping and milestone reporting",
    ],
    image: "/images/industrial/industrial-construction.jpg",
    imageAlt:
      "Large-scale industrial construction site with concrete foundations and structural steel columns",
  },
  {
    id: "industrial-contracts",
    slug: "industrial-contracts",
    title: "Industrial Contracts",
    shortTitle: "Industrial Contracts",
    tagline: "Structured contract execution with single-point accountability.",
    description:
      "SMEC partners with industrial enterprises and prime contractors under structured work contracts covering fabrication, erection, civil construction, and plant maintenance expansions across Tamil Nadu and neighboring industrial corridors.",
    activities: [
      "Item-rate and turnkey structural & civil package execution",
      "Multi-disciplinary site mobilization and manpower deployment",
      "Scheduled plant shutdown, bay extension, and modification contracts",
      "End-to-end execution tracking from material intake to completion",
    ],
    deliverables: [
      "Single-point coordination for engineering, steel, and civil packages",
      "Transparent milestone communication with client project teams",
      "Compliance with industrial client site protocols",
    ],
    image: "/images/industrial/factory-shed-infrastructure.jpg",
    imageAlt:
      "Completed modern industrial factory building with clean steel cladding and wide clear-span bays",
  },
];

export const whyChooseSmec = [
  {
    title: "Integrated Steel & Civil Execution",
    description:
      "Combining heavy steel fabrication, site erection, engineering coordination, and civil construction reduces handoff delays and simplifies project accountability.",
  },
  {
    title: "Proven Industrial Client Base",
    description:
      "Trusted by manufacturing, automotive component, electronics, rail tech, and industrial companies across Sriperumbudur, Irungattukottai, Hosur, Chennai, and beyond.",
  },
  {
    title: "Disciplined Site Safety & Quality",
    description:
      "Focused attention on dimensional accuracy, clean welding, proper bolting, and safe elevated erection practices throughout every project stage.",
  },
  {
    title: "Responsive Contract Delivery",
    description:
      "Structured mobilization and direct leadership involvement ensure practical problem-solving and dependable progress on site.",
  },
] as const;

export const industriesServed = [
  {
    name: "Automotive & Component Manufacturing",
    description:
      "Production bays, press shops, assembly sheds, and mezzanine platforms supporting high-throughput component plants.",
  },
  {
    name: "Electronics & Electrical Facilities",
    description:
      "Clean, well-aligned industrial structures, utility enclosures, and expansion bays for precision electronics manufacturing.",
  },
  {
    name: "Heavy Engineering & Rail Technology",
    description:
      "Heavy structural steel frames, crane-supporting girders, and robust fabrication yards built for demanding loads.",
  },
  {
    name: "Energy, Petrochemical & Warehousing",
    description:
      "Pipe support structures, storage sheds, loading bays, and civil infrastructure for industrial and logistics hubs.",
  },
] as const;

export const portfolioCategories = [
  "All",
  "Structural Steel Fabrication",
  "Industrial Steel Buildings",
  "Steel Erection",
  "Construction Works",
  "Industrial Infrastructure",
] as const;

export const projectsPortfolioVisuals: ProjectVisualItem[] = [
  {
    id: "proj-vis-1",
    title: "Long-Span Heavy Structural Steel Erection",
    category: "Steel Erection",
    description:
      "Illustrative reference representing crane-assisted lifting, column plumbing, and truss alignment for large industrial production halls.",
    scopeHighlights: [
      "Primary steel columns & roof trusses",
      "High-strength bolted connections",
      "Sequenced crane erection",
    ],
    image: "/images/industrial/hero-steel-erection.jpg",
    imageAlt:
      "Illustrative industrial visual of heavy structural steel erection with mobile crane and steel roof trusses",
  },
  {
    id: "proj-vis-2",
    title: "Built-Up Beams & Heavy Girder Fabrication",
    category: "Structural Steel Fabrication",
    description:
      "Illustrative reference representing shop fabrication of heavy I-beams, plate girders, and structural sub-assemblies.",
    scopeHighlights: [
      "Heavy plate & section cutting",
      "Precision fit-up and welding",
      "Protective primer coating",
    ],
    image: "/images/industrial/heavy-steel-fabrication.jpg",
    imageAlt:
      "Illustrative industrial visual of heavy steel I-beams and fabricated girders in a fabrication bay",
  },
  {
    id: "proj-vis-3",
    title: "Pre-Engineered Industrial Factory Enclosure",
    category: "Industrial Steel Buildings",
    description:
      "Illustrative reference representing completed clear-span factory buildings with insulated roofing and exterior metal cladding.",
    scopeHighlights: [
      "Clear-span portal frames",
      "Wall cladding & roof sheeting",
      "Industrial yard integration",
    ],
    image: "/images/industrial/factory-shed-infrastructure.jpg",
    imageAlt:
      "Illustrative industrial visual of a modern industrial steel factory building with corrugated metal cladding",
  },
  {
    id: "proj-vis-4",
    title: "Industrial Civil Plinths & Plant Foundations",
    category: "Construction Works",
    description:
      "Illustrative reference representing reinforced concrete foundations, anchor bolt layouts, and integrated masonry construction.",
    scopeHighlights: [
      "RCC column pedestals",
      "Anchor bolt alignment",
      "Industrial masonry & flooring",
    ],
    image: "/images/industrial/industrial-construction.jpg",
    imageAlt:
      "Illustrative industrial visual of industrial plant construction with concrete foundations and steel columns",
  },
  {
    id: "proj-vis-5",
    title: "Clear-Span Structural Truss & Bay Framework",
    category: "Industrial Infrastructure",
    description:
      "Illustrative reference representing interior structural steel roof systems, purlin bracing, and skylight-ready industrial bays.",
    scopeHighlights: [
      "Painted truss & purlin grid",
      "Roof bracing & sag rods",
      "Wide-bay industrial layout",
    ],
    image: "/images/industrial/structural-steel-framework.jpg",
    imageAlt:
      "Illustrative industrial visual of painted structural steel roof trusses inside an industrial building",
  },
  {
    id: "proj-vis-6",
    title: "Precision Structural Welding & Connection Assembly",
    category: "Structural Steel Fabrication",
    description:
      "Illustrative reference representing skilled structural welding on heavy steel joints, gusset plates, and stiffeners.",
    scopeHighlights: [
      "Structural joint welding",
      "Gusset & stiffener assembly",
      "Visual weld verification",
    ],
    image: "/images/industrial/welding-fabrication.jpg",
    imageAlt:
      "Illustrative industrial visual of steel welding on heavy structural steel beams in an industrial workshop",
  },
];

export const galleryCategories = [
  "All",
  "Steel Fabrication",
  "Structural Steel",
  "Industrial Construction",
  "Factory Buildings",
  "Steel Erection",
  "Engineering Works",
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Heavy Steel Truss & Crane Erection",
    category: "Steel Erection",
    caption:
      "Illustrative visual: Multi-bay structural steel lifting and portal frame erection at an industrial site.",
    image: "/images/industrial/hero-steel-erection.jpg",
    imageAlt: "Heavy steel trusses being erected by mobile crane at an industrial site",
  },
  {
    id: "gal-2",
    title: "Workshop Steel Beam Fabrication",
    category: "Steel Fabrication",
    caption:
      "Illustrative visual: Heavy structural I-beams and steel members staged in a fabrication bay.",
    image: "/images/industrial/heavy-steel-fabrication.jpg",
    imageAlt: "Fabricated steel I-beams arranged inside an industrial steel workshop",
  },
  {
    id: "gal-3",
    title: "Structural Welding Operations",
    category: "Steel Fabrication",
    caption:
      "Illustrative visual: Precision structural welding on heavy steel beam assemblies.",
    image: "/images/industrial/welding-fabrication.jpg",
    imageAlt: "Industrial welder joining heavy structural steel beams",
  },
  {
    id: "gal-4",
    title: "Clear-Span Roof Truss Grid",
    category: "Structural Steel",
    caption:
      "Illustrative visual: Interconnected structural steel trusses, purlins, and bracing inside a factory hall.",
    image: "/images/industrial/structural-steel-framework.jpg",
    imageAlt: "Interior view of painted structural steel roof trusses and columns",
  },
  {
    id: "gal-5",
    title: "Elevated Steel Portal Connection",
    category: "Steel Erection",
    caption:
      "Illustrative visual: Site erectors aligning and securing elevated structural steel connections.",
    image: "/images/industrial/steel-erection-site.jpg",
    imageAlt: "Steel erectors working on elevated structural steel portal frames",
  },
  {
    id: "gal-6",
    title: "Industrial Factory Building Exterior",
    category: "Factory Buildings",
    caption:
      "Illustrative visual: Modern industrial manufacturing facility with metal cladding and clear-span structure.",
    image: "/images/industrial/factory-shed-infrastructure.jpg",
    imageAlt: "Completed modern industrial factory shed exterior",
  },
  {
    id: "gal-7",
    title: "Plant Civil & Steel Integration",
    category: "Industrial Construction",
    caption:
      "Illustrative visual: Reinforced concrete pedestals integrated with structural steel columns on site.",
    image: "/images/industrial/industrial-construction.jpg",
    imageAlt: "Industrial construction site showing concrete plinths and erected steel columns",
  },
  {
    id: "gal-8",
    title: "Engineering Blueprint & Site Review",
    category: "Engineering Works",
    caption:
      "Illustrative visual: Structural drawing verification and field coordination on an active site.",
    image: "/images/industrial/structural-engineering.jpg",
    imageAlt: "Engineers reviewing structural drawings at a steel construction site",
  },
];

/**
 * Valuable Clients verified directly from the official SMEC company brochure.
 * Original company spellings and locations are preserved.
 */
export const clientsData: ClientEntry[] = [
  { id: 1, name: "SHANKOO ENGINEERING PVT LTD", location: "CHETTIPED" },
  { id: 2, name: "KOREA FUEL TECH INDIA PVT LTD", location: "NAMBAKKAM" },
  { id: 3, name: "B. LUMAX LTD", location: "IRUGATTUKOTTAI" },
  { id: 4, name: "IKD CONTROLS INDIA LIMITED", location: "ANANTHAPUR" },
  { id: 5, name: "DONG A INDIA AUTOMOTIVE PVT LTD", location: "IRUGATTUKOTTAI" },
  { id: 6, name: "SH ELECTRONICS INDIA PVT LTD", location: "KANCHIPURAM" },
  { id: 7, name: "ACE PARK", location: "PENKKONDA AP" },
  { id: 8, name: "DAECHANG INDIA SEAT COMPANY PVT LTD", location: "RANJANI" },
  { id: 9, name: "SABARANA ELECTRICALS PVT LTD", location: "CHETTIPED" },
  { id: 10, name: "UNISOL INDIA PVT LTD", location: "CHETTIPED" },
  { id: 11, name: "KN SEAT COMPANY PVT LTD", location: "WALAJABAD" },
  { id: 12, name: "DAECHANG SEAT COMPANY PVT LTD", location: "PENKKONDA AP" },
  { id: 13, name: "JANANI CONSTRUCTIONS", location: "HOSUR" },
  { id: 14, name: "TEREX INDIA PVT LTD", location: "HOSUR" },
  { id: 15, name: "FAWLEY TRANSPORT RAIL TECH. INDIA PVT LTD", location: "HOSUR" },
  { id: 16, name: "GLODY INDUSTRIAL CONSTRUCTIONS PVT LTD", location: "CHENNAI" },
  { id: 17, name: "MURTHY BILOTECH PVT LTD", location: "CHENNAI" },
  { id: 18, name: "BHARAT PETROLEUM CORPORATION LTD", location: "CHENNAI" },
  { id: 19, name: "JM FRICTECH INDIA PVT LTD", location: "IRUGATTUKOTTAI" },
  { id: 20, name: "JM FRICTECH INDIA PVT LTD", location: "VALLAM" },
  { id: 21, name: "FERROTECH INDIA PVT. LTD.", location: "VALLAM" },
  { id: 22, name: "L-PRO VISUALS", location: "CHENNAI" },
  { id: 23, name: "UNITED PLASTICS", location: "VALLAM" },
  { id: 24, name: "MANGAL INDUSTRIES", location: "CHETTIPEDU" },
  { id: 25, name: "LOTTE INDIA CORPORATION", location: "NEMAM" },
  { id: 26, name: "GANAPATHY METALS", location: "K.N.MAGAR" },
];
