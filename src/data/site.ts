export const SITE = {
  name: "KHATU SHYAM INTERIOR",
  shortName: "KSI",
  tagline: "Crafting Spaces. Defining Lifestyle.",
  phoneDisplay: "+91 77078 86000",
  phoneHref: "tel:+917707886000",
  /**
   * Configurable WhatsApp number in international format (no '+' or spaces).
   * Matches the listed business phone +91 77078 86000.
   */
  whatsappNumber: "917707886000",
  whatsappDefaultMessage:
    "Hello Khatu Shyam Interior, I am interested in your interior design services.",
  address: {
    line1: "Super Cycle Market, Gill Road,",
    line2: "Janta Nagar, Ludhiana,",
    line3: "Punjab 141003, India.",
    full: "Super Cycle Market, Gill Road, Janta Nagar, Ludhiana, Punjab 141003, India.",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Super+Cycle+Market,+Gill+Road,+Janta+Nagar,+Ludhiana,+Punjab+141003,+India",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Super%20Cycle%20Market%20Gill%20Road%20Janta%20Nagar%20Ludhiana%20Punjab%20141003&t=&z=15&ie=UTF8&iwloc=&output=embed",
  social: {
    instagram: "https://instagram.com/", // Configurable: replace with studio Instagram handle
    facebook: "https://facebook.com/", // Configurable: replace with studio Facebook page
  },
  hours: "Mon – Sat · 10:00 AM – 7:00 PM",
  email: "info@khatushyaminterior.com", // Configurable: replace with official studio email
  copyrightYear: 2026,
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? SITE.whatsappDefaultMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const HERO_IMAGE = {
  src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2200&q=85",
  alt: "Luxury contemporary living room with warm wood paneling, designer lighting, marble accents, and sculptural seating",
};

export const ABOUT_IMAGE = {
  src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1400&q=85",
  alt: "Curated contemporary interior vignette with woven pendant lights, marble table, and architectural warmth",
};

export const STATEMENT_IMAGE = {
  src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85",
  alt: "Cinematic architectural interior showcasing refined textures, dramatic lighting, and open spatial proportion",
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "residential",
    number: "01",
    title: "Residential Interior Design",
    description:
      "Bespoke homes tailored to how you live, gather, and unwind—balanced in light, texture, and proportion.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=82",
    alt: "Contemporary luxury residence with refined architectural detailing",
    span: "wide",
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Interiors",
    description:
      "Offices, showrooms, and studios designed to project authority, clarity, and effortless flow.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=82",
    alt: "Architectural commercial office space with clean wooden geometry and glass",
  },
  {
    id: "modular-kitchen",
    number: "03",
    title: "Modular Kitchens",
    description:
      "Precision cabinetry, stone countertops, and concealed hardware engineered for daily grace.",
    image:
      "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1200&q=82",
    alt: "Modern modular kitchen with marble island and streamlined cabinetry",
  },
  {
    id: "bedroom",
    number: "04",
    title: "Bedroom Interiors",
    description:
      "Serene private sanctuaries layered with tactile fabrics, warm timber, and soft ambient illumination.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=82",
    alt: "Luxury minimalist master bedroom with layered soft lighting",
  },
  {
    id: "living-dining",
    number: "05",
    title: "Living & Dining Spaces",
    description:
      "Statement social rooms uniting sculptural furniture, natural stone, and cohesive hospitality.",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1400&q=82",
    alt: "Elegant living room featuring marble accents, bright seating, and curated styling",
    span: "wide",
  },
  {
    id: "lighting-ceiling",
    number: "06",
    title: "False Ceiling & Lighting",
    description:
      "Architectural cove lighting, recessed profiles, and statement pendants that sculpt mood after dusk.",
    image:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=82",
    alt: "Modern architectural space enhanced by integrated ceiling and ambient lighting",
  },
  {
    id: "space-planning",
    number: "07",
    title: "Space Planning",
    description:
      "Intelligent circulation, zoning, and furniture layouts that unlock every square foot with calm clarity.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=82",
    alt: "Thoughtfully planned minimalist interior room with balanced spatial layout",
  },
  {
    id: "turnkey",
    number: "08",
    title: "Turnkey Interior Solutions",
    description:
      "Single-point accountability from initial sketches and sourcing to site supervision and final styling.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=82",
    alt: "Complete turnkey luxury interior environment with cohesive architectural finishes",
    span: "wide",
  },
];

export type ProjectCategory =
  | "All"
  | "Residential"
  | "Living"
  | "Bedroom"
  | "Kitchen"
  | "Commercial";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Residential",
  "Living",
  "Bedroom",
  "Kitchen",
  "Commercial",
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  styleLabel: string;
  materials: string;
  conceptNote: string;
  image: string;
  alt: string;
  layout: "featured" | "tall" | "wide" | "square";
}

/**
 * Curated visual direction concepts using replaceable demo photography.
 * Explicitly labeled as "Concept Demo" so fictional demos are never presented as completed client builds.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "concept-atelier-residence",
    title: "Courtyard Residence Concept",
    category: "Residential",
    styleLabel: "Concept Demo · Contemporary Villa",
    materials: "Smoked Oak · Travertine · Brushed Copper",
    conceptNote:
      "A calm residential vision framing double-height daylight, seamless stone floors, and warm bespoke joinery across family living zones.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=82",
    alt: "Concept Demo: Luxury contemporary villa architecture and warm interior connection",
    layout: "featured",
  },
  {
    id: "concept-monolith-living",
    title: "Sculptural Lounge Study",
    category: "Living",
    styleLabel: "Concept Demo · Living Room",
    materials: "Mist Bouclé · Walnut Paneling · Veined Marble",
    conceptNote:
      "Balanced asymmetry built around low sculptural seating, soft architectural drapery, and a calm neutral palette anchored by dark timber.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Sculptural contemporary living room interior",
    layout: "tall",
  },
  {
    id: "concept-atelier-kitchen",
    title: "Stone Island Culinary Suite",
    category: "Kitchen",
    styleLabel: "Concept Demo · Modular Kitchen",
    materials: "Calacatta Quartz · Matte Charcoal · Brass Trim",
    conceptNote:
      "A sleek open modular kitchen emphasizing concealed storage walls, waterfall island ergonomics, and warm pendant task illumination.",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Sleek designer modular kitchen with bright stone surfaces",
    layout: "square",
  },
  {
    id: "concept-quiet-suite",
    title: "Warm Minimal Master Suite",
    category: "Bedroom",
    styleLabel: "Concept Demo · Bedroom",
    materials: "Linen Weaves · Fluted Ash · Warm Cove LED",
    conceptNote:
      "Designed for restorative calm—restrained tonal surfaces, recessed bedside lighting, and tailored upholstered millwork.",
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Luxury minimalist bedroom suite with warm timber accents",
    layout: "square",
  },
  {
    id: "concept-executive-boardroom",
    title: "Architectural Workspace Vision",
    category: "Commercial",
    styleLabel: "Concept Demo · Modern Office",
    materials: "Acoustic Glass · Natural Oak · Matte Black Steel",
    conceptNote:
      "A crisp executive environment pairing clear sightlines, daylight-drenched workstations, and disciplined material restraint.",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=82",
    alt: "Concept Demo: Modern commercial office and architectural workspace",
    layout: "wide",
  },
  {
    id: "concept-marble-kitchen-ii",
    title: "Integrated Pantry & Dining",
    category: "Kitchen",
    styleLabel: "Concept Demo · Culinary Architecture",
    materials: "Honed Stone · Smoked Veneer · Soft-Close Profiles",
    conceptNote:
      "Seamless alignment between prep zones, breakfast counter, and ambient ceiling profiles for effortless entertaining.",
    image:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Luxury open-plan kitchen and architectural island",
    layout: "tall",
  },
  {
    id: "concept-gallery-living",
    title: "Daylight Gallery Apartment",
    category: "Residential",
    styleLabel: "Concept Demo · Luxury Apartment",
    materials: "Micro-Cement · Warm Walnut · Brushed Bronze",
    conceptNote:
      "An airy metropolitan apartment concept where curated textures and long axial views replace visual clutter.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Luxury residential apartment interior",
    layout: "square",
  },
  {
    id: "concept-serene-bedroom-ii",
    title: "Textured Retreat Bedroom",
    category: "Bedroom",
    styleLabel: "Concept Demo · Guest & Primary Suite",
    materials: "Brushed Cotton · Limestone Tone · Dark Teak",
    conceptNote:
      "Hotel-caliber serenity achieved through disciplined symmetry, low-glare reading sconces, and quiet monochrome harmony.",
    image:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Contemporary boutique-style bedroom interior",
    layout: "square",
  },
  {
    id: "concept-studio-lounge",
    title: "Creative Studio Reception",
    category: "Commercial",
    styleLabel: "Concept Demo · Commercial Lounge",
    materials: "Terrazzo · Smoked Glass · Timber Louvers",
    conceptNote:
      "An inviting commercial welcome zone engineered to balance acoustic comfort with striking architectural presence.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=82",
    alt: "Concept Demo: Bright contemporary commercial interior workspace",
    layout: "wide",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "compass" as const,
    title: "Thoughtful Design",
    description:
      "Every proportion, material junction, and shadow line begins with clear architectural intent.",
  },
  {
    icon: "gem" as const,
    title: "Quality Materials",
    description:
      "Curated veneers, natural stones, hardware, and finishes selected to age with grace.",
  },
  {
    icon: "layout" as const,
    title: "Functional Spaces",
    description:
      "Storage, lighting, and circulation choreographed silently around daily rituals.",
  },
  {
    icon: "sparkles" as const,
    title: "Personalized Approach",
    description:
      "Direct collaboration from moodboard to handover—shaped around your lifestyle, never templates.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    description: "We listen, visit your site, and understand your vision, routine, and spatial priorities.",
  },
  {
    number: "02",
    title: "Concept & Planning",
    description: "Zoning layouts, moodboards, and architectural direction aligned to your lifestyle.",
  },
  {
    number: "03",
    title: "Design Development",
    description: "Detailed elevations, material selections, lighting plans, and custom millwork drawings.",
  },
  {
    number: "04",
    title: "Execution",
    description: "Supervised craftsmanship, finish coordination, and refined handover with lasting polish.",
  },
];

export interface GalleryItem {
  id: string;
  label: string;
  category: string;
  src: string;
  alt: string;
  gridClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    label: "Living Architecture",
    category: "Luxury Living Rooms",
    src: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1400&q=82",
    alt: "Luxury modern living room with sculptural decor and soft neutral palette",
    gridClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "gal-2",
    label: "Warm Timber & Dining",
    category: "Marble & Wood Interiors",
    src: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=82",
    alt: "Refined dining interior blending wooden textures and architectural lighting",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "gal-3",
    label: "Restorative Suite",
    category: "Contemporary Bedrooms",
    src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82",
    alt: "Contemporary suite bedroom with balanced light and plush textures",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "gal-4",
    label: "Culinary Minimalism",
    category: "Designer Kitchens",
    src: "https://images.unsplash.com/photo-1556910096-6f5e72db6803?auto=format&fit=crop&w=1200&q=82",
    alt: "Minimalist designer kitchen showcasing crisp stone details and cabinetry",
    gridClass: "md:col-span-1 md:row-span-2",
  },
  {
    id: "gal-5",
    label: "Open Horizon Living",
    category: "Architectural Lighting",
    src: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=1400&q=82",
    alt: "Bright open-concept living and dining area with floor-to-ceiling light",
    gridClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "gal-6",
    label: "Sculpted Proportions",
    category: "Premium Furniture",
    src: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1200&q=82",
    alt: "Refined contemporary apartment interior featuring curated furniture pieces",
    gridClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "gal-7",
    label: "Evening Materiality",
    category: "Marble & Wood Interiors",
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=82",
    alt: "Modern residential interior and architectural volume at dusk",
    gridClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "gal-8",
    label: "Detail & Daylight",
    category: "Architectural Details",
    src: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=1200&q=82",
    alt: "Architectural kitchen and interior daylight composition",
    gridClass: "md:col-span-1 md:row-span-1",
  },
];

export const PROJECT_TYPE_OPTIONS = [
  "Residential Interior Design",
  "Commercial Interiors",
  "Modular Kitchen",
  "Bedroom Interior",
  "Living & Dining Space",
  "False Ceiling & Lighting",
  "Space Planning",
  "Turnkey Interior Solution",
];
