// ─── SITE & BRAND STORY ───────────────────────────────────────────
// Positioning comes from the owner's brief (docs/brief.md).
export const SITE = {
  url: "https://vishaloffset.vercel.app",
  name: "Vishal Offset",
  description:
    "Since 1983, three generations of print and creative excellence in Vadodara — commercial printing and packaging, large-format backdrops, branding and signage for any space, and wedding stationery and gifting through Sajavvat.",
};

/** The recurring brand line, used across the site. */
export const BRAND_LINE = "Since 1983 | Three Generations of Print & Creative Excellence";
/** What a visitor should feel. */
export const PROMISE = "Impressed by what's possible. Confident in who's making it.";

// The four process inks. Every accent on the site is one of these.
export type Ink = "cyan" | "magenta" | "yellow";

// Tailwind needs full class names in source, so map ink → classes here.
export const INK_BG: Record<Ink, string> = { cyan: "bg-cyan", magenta: "bg-magenta", yellow: "bg-yellow" };
export const INK_TEXT_ON: Record<Ink, string> = { cyan: "text-ink", magenta: "text-paper", yellow: "text-ink" };
export const INK_TEXT: Record<Ink, string> = { cyan: "text-cyan", magenta: "text-magenta", yellow: "text-[#B89500]" };
export const INK_HOVER_TINT: Record<Ink, string> = {
  cyan: "hover:bg-cyan/25",
  magenta: "hover:bg-magenta/15",
  yellow: "hover:bg-yellow/50",
};
export const INK_SHADOW: Record<Ink, string> = {
  cyan: "shadow-[10px_10px_0_0_var(--color-cyan)]",
  magenta: "shadow-[10px_10px_0_0_var(--color-magenta)]",
  yellow: "shadow-[10px_10px_0_0_var(--color-yellow)]",
};

// ─── NAVIGATION (owner's menu) ────────────────────────────────────
export type NavLink = { label: string; href: string; badge?: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Printing & Packaging", href: "/printing-packaging" },
  { label: "Large Format & Signage", href: "/large-format" },
  { label: "Our Work", href: "/work" },
  { label: "Sajavvat", href: "/sajavvat", badge: "Creative Studio" },
];
export const CONTACT_LINK = { label: "Contact", href: "/contact" };

// ─── CONTACT ──────────────────────────────────────────────────────
export const CONTACT = {
  address1: "C-1, Sardar Estate, Road No-1,",
  address2: "Ajwa Road, Vadodara 390 019",
  phone1: "+91 98980 10552",
  phone1Tel: "+919898010552",
  phone2: "0265 256 0194",
  phone2Tel: "+912652560194",
  email: "vvishalooffset@gmail.com",
  hours: "Mon–Sat · 10:30 AM – 7:00 PM",
  whatsappNumber: "919898010552",
  mapsUrl: "https://www.google.com/maps?q=Sardar+Estate,+Ajwa+Road,+Vadodara,+Gujarat+390019",
  instagramPress: "https://www.instagram.com/vishal_offset/",
  instagramSajavvat: "https://www.instagram.com/sajavvat_india/",
};

/** Build a wa.me link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// ─── PHOTOS ───────────────────────────────────────────────────────
// All photos come from @vishal_offset and @sajavvat_india. See docs/photos.md.
export type Photo = { src: string; alt: string };

/** Hero: one oversized composition of printed output in action. */
export const HERO_COMPOSITION: { ink: Ink; photo: Photo }[] = [
  { ink: "magenta", photo: { src: "/images/press/lf-cutout-display.webp", alt: "A large printed cut-out display installation" } },
  { ink: "cyan", photo: { src: "/images/press/work-mall-hoarding.webp", alt: "Festive entrance branding at a shopping mall" } },
  { ink: "yellow", photo: { src: "/images/press/floor-paper-stacks.webp", alt: "Stacks of freshly printed sheets" } },
  { ink: "cyan", photo: { src: "/images/sajavvat/peacock-envelopes.webp", alt: "Printed envelopes by Sajavvat" } },
];

// ─── THE THREE VERTICALS ──────────────────────────────────────────
export type Vertical = {
  id: "printing" | "large-format" | "sajavvat";
  href: string;
  number: string;
  title: string;
  lede: string;
  applications: string[];
  image: Photo;
  ink: Ink;
};

export const VERTICALS: Vertical[] = [
  {
    id: "large-format",
    href: "/large-format",
    number: "01",
    title: "Digital & Large Format Printing",
    lede: "Backdrops, branding and signage for any space or setup — printed big and made to stand out.",
    applications: ["Event & stage backdrops", "Mall & retail branding", "Exhibition & stall graphics", "Hoardings, flex & backlit", "Indoor & outdoor signage", "Window, wall & floor graphics"],
    image: { src: "/images/press/lf-shoppers-launch.webp", alt: "New-launch vinyl branding at a department store" },
    ink: "magenta",
  },
  {
    id: "printing",
    href: "/printing-packaging",
    number: "02",
    title: "Commercial Printing & Packaging",
    lede: "Offset and digital printing for the labels, inserts, collateral and boxes a business runs on.",
    applications: ["Offset & digital printing", "Labels & stickers", "Pharma inserts", "Brochures, catalogues & flyers", "Cartons & premium boxes"],
    image: { src: "/images/press/work-drawer-box.webp", alt: "Premium rigid drawer box with a printed insert card" },
    ink: "cyan",
  },
  {
    id: "sajavvat",
    href: "/sajavvat",
    number: "03",
    title: "Creative & Gifting Solutions by Sajavvat",
    lede: "Wedding stationery, curated hampers and gifting from the press's own creative studio.",
    applications: ["Wedding stationery", "Corporate & personalised gifting", "Curated hampers", "Event stationery & celebration essentials"],
    image: { src: "/images/sajavvat/stationery.webp", alt: "Passport-style wedding invitations by Sajavvat" },
    ink: "yellow",
  },
];

// ─── SHOWCASES ────────────────────────────────────────────────────
export type Project = {
  title: string;
  context: string;
  featured?: boolean; // shown in "Selected work" on the home page
  vertical: Vertical["id"];
  image: string;
  ink: Ink;
};

// Brand rule: never name a brand in captions, titles or copy. Brands appear only in CLIENTS below.
// A brand's name or logo showing inside a photo is fine — it's our work.
export const PROJECTS: Project[] = [
  // Large format
  { title: "Festive entrance branding", context: "Shopping mall entrance gate", featured: true, vertical: "large-format", image: "/images/press/work-mall-hoarding.webp", ink: "magenta" },
  { title: "New-launch vinyl branding", context: "Department store launch", vertical: "large-format", image: "/images/press/lf-shoppers-launch.webp", ink: "cyan" },
  { title: "Illustrated cut-out display", context: "Printed and mounted standee", vertical: "large-format", image: "/images/press/lf-cutout-display.webp", ink: "yellow" },
  { title: "Festive in-store display", context: "Point-of-sale cut-out", featured: true, vertical: "large-format", image: "/images/press/work-modak-display.webp", ink: "magenta" },
  { title: "Retail display box", context: "Point-of-sale display", vertical: "large-format", image: "/images/press/work-display-box.webp", ink: "cyan" },
  { title: "Floor vinyl graphics", context: "Retail and mall floors", vertical: "large-format", image: "/images/press/lf-floor-vinyl.webp", ink: "yellow" },
  { title: "Push / pull door vinyl", context: "Premium vinyl signage", vertical: "large-format", image: "/images/press/lf-door-vinyl.webp", ink: "magenta" },
  // Printing & packaging
  { title: "Gold-foil premium boxes", context: "Foil and digital printing", featured: true, vertical: "printing", image: "/images/press/work-gold-foil-card.webp", ink: "yellow" },
  { title: "Agarbatti boxes on recyclable kraft", context: "Gold foil on brown paper", vertical: "printing", image: "/images/press/pp-agarbatti-boxes.webp", ink: "cyan" },
  { title: "Rigid drawer box", context: "Premium skincare packaging", featured: true, vertical: "printing", image: "/images/press/work-drawer-box.webp", ink: "magenta" },
  { title: "Custom sticker sheets", context: "Die-cut labels", vertical: "printing", image: "/images/press/work-stickers.webp", ink: "yellow" },
  { title: "Booklets, pinned and bound", context: "Printing and finishing", vertical: "printing", image: "/images/press/work-booklets.webp", ink: "cyan" },
  { title: "Hospital file printing", context: "High-volume offset run", vertical: "printing", image: "/images/press/work-file-printing.webp", ink: "magenta" },
  // Sajavvat
  { title: "Event conversation passports", context: "Event stationery", featured: true, vertical: "sajavvat", image: "/images/sajavvat/conversation-passport.webp", ink: "yellow" },
  { title: "Destination wedding invitations", context: "Passport-style stationery", vertical: "sajavvat", image: "/images/sajavvat/stationery.webp", ink: "cyan" },
  { title: "Peacock Ganpati decor", context: "Celebration essentials", vertical: "sajavvat", image: "/images/sajavvat/decor.webp", ink: "magenta" },
  { title: "Curated Diwali hamper", context: "Festive gifting", vertical: "sajavvat", image: "/images/sajavvat/gifting.webp", ink: "yellow" },
];

/** A spread across all three business lines for the home page. */
export const SELECTED_WORK = PROJECTS.filter((p) => p.featured);

/** Brands we've worked with — the one place brand names appear. Owner to extend. */
export const CLIENTS = ["Ampaero", "Anahata Organic", "Gallery White", "Intune", "Jagdish", "The No Full Stop Club"];

// ─── LARGE FORMAT & SIGNAGE PAGE ──────────────────────────────────
export type Application = { title: string; desc: string };

export const LARGE_FORMAT_APPLICATIONS: Application[] = [
  { title: "Event & stage backdrops", desc: "Stage backdrops, photo walls and venue branding for launches, conferences, weddings and festivals." },
  { title: "Mall & retail branding", desc: "Entrance gates, launch windows, festive campaigns, cut-outs and in-store displays." },
  { title: "Exhibition & stall graphics", desc: "Stall fascias, panels and standees that hold their own on a crowded floor." },
  { title: "Hoardings, flex & backlit", desc: "Front-lit flex and backlit translites for hoardings, facades and lightboxes." },
  { title: "Indoor & outdoor signage", desc: "Directional, safety and brand signage on sunboard, foamsheet and more — weatherproof where it needs to be." },
  { title: "Window, wall & floor graphics", desc: "Vinyl on glass, walls, doors and floors — for showrooms, offices, cafés and stores." },
];

export const LARGE_FORMAT_CAPABILITY = {
  photo: { src: "/images/press/digital-press-head.webp", alt: "The wide-format digital printer's print head and ink cartridges" } as Photo,
  title: "Eco-solvent wide-format, in-house.",
  points: [
    "Roland eco-solvent printing up to 5 ft wide",
    "Eco-friendly inks, waterproof and weather-resistant",
    "UV-stable colour that resists fading",
    "Suited to indoor and outdoor branding",
  ],
};

// ─── PRINTING & PACKAGING PAGE ────────────────────────────────────
export const PRINTING_APPLICATIONS: Application[] = [
  { title: "Offset & digital printing", desc: "Offset for high volumes at a lower cost per unit; digital for short runs, fast turnarounds and variable data." },
  { title: "Labels & stickers", desc: "Product labels, die-cut stickers and sticker sheets for brands and packaging." },
  { title: "Pharma inserts", desc: "High-volume inserts, folded on our automatic insert folder and ready for packing." },
  { title: "Brochures, catalogues, flyers & collateral", desc: "Marketing material that holds colour, folds clean and binds properly." },
  { title: "Cartons & premium packaging", desc: "Rigid boxes, cartons and foil-finished packaging, including on recyclable kraft." },
  { title: "Finishing, under the same roof", desc: "Lamination, UV coating, die-cutting, folding, pinning and binding." },
];

/** Machinery shown only where it proves a capability. */
export const PRINTING_CAPABILITY: (Photo & { caption: string })[] = [
  { src: "/images/press/floor-press-run.webp", alt: "Sheets running through the offset press", caption: "High-speed offset for long runs" },
  { src: "/images/press/floor-guillotine.webp", alt: "A printed stack trimmed on the program cutter", caption: "Programmable cutting to size" },
  { src: "/images/press/floor-paper-stacks.webp", alt: "Finished stacks of printed sheets", caption: "Volume, finished and stacked" },
];

export const MATERIALS = ["Coated paper", "Textured stock", "Recyclable kraft", "Vinyl", "Flex", "Translite", "Sunboard", "Foamsheet", "Canvas", "Gold & silver foil"];

export const EQUIPMENT = [
  "High-speed offset press", "Multi-colour Image Runner (digital)", "Roland eco-solvent 5 ft",
  "Automatic insert folder", "Program cutter", "UV coater", "Die-cutting & creasing",
  "Lamination", "Spiral binding", "Saddle stitching",
];

// Useful questions only, answered from the press's own published information.
export type Faq = { q: string; a: string };

export const PRINTING_FAQ: Faq[] = [
  { q: "Offset or digital — which do I need?", a: "Offset suits high volumes at a lower cost per unit. Digital suits smaller batches, quick turnarounds and personalised or variable data. Tell us the job and we'll recommend the right one." },
  { q: "Can you print small quantities?", a: "Yes. Digital printing makes short runs economical, with quick set-up." },
  { q: "What's the minimum order for custom packaging?", a: "Custom packaging starts from 200 pieces." },
];

export const LARGE_FORMAT_FAQ: Faq[] = [
  { q: "Is eco-solvent vinyl suitable outdoors?", a: "Yes. Eco-solvent prints are waterproof, weather-resistant and UV-stable, so colours hold up indoors and out." },
  { q: "Do you make sunboard signage?", a: "Yes — vinyl mounted on sunboard for wayfinding and directional signs. It is UV-resistant, weatherproof and long-lasting." },
];

// ─── LEGACY ───────────────────────────────────────────────────────
export const LEGACY_PILLARS = [
  { word: "Trust", desc: "Earned since 1983, one finished job at a time.", ink: "cyan" as Ink },
  { word: "Knowledge", desc: "Four decades of know-how in ink, paper, vinyl and finishing, handed from one generation to the next.", ink: "magenta" as Ink },
  { word: "Relationships", desc: "Maintained across generations — of our family, and of the businesses we print for.", ink: "yellow" as Ink },
];

export type FamilyMember = { initial: string; name: string; role: string; bio: string; ink: Ink };

export const FAMILY: FamilyMember[] = [
  {
    initial: "J",
    name: "Jaisingh Nimbalkar",
    role: "Co-founder · First generation",
    bio: "Set up the press with his son in 1983. The patience and precision he brought to the floor still set the standard.",
    ink: "cyan",
  },
  {
    initial: "V",
    name: "Mr. Vishal Nimbalkar",
    role: "Co-founder & master printer · Second generation",
    bio: "Has run the press since day one. Still checks every premium run himself, from first proof to final dispatch.",
    ink: "magenta",
  },
  {
    initial: "D",
    name: "Durva Nimbalkar",
    role: "Third generation",
    bio: "Carrying the craft forward — and the creative mind behind Sajavvat, the press's studio for stationery and gifting.",
    ink: "yellow",
  },
];

// ─── SAJAVVAT ─────────────────────────────────────────────────────
export const SAJAVVAT = {
  name: "Sajavvat",
  tagline: "The creative studio of Vishal Offset",
  promise: "Gifting that doesn't look like everyone else's.",
  intro:
    "Wedding stationery, curated hampers and gifting — designed in Vadodara and printed on our own press, for the days worth dressing up.",
  handle: "@sajavvat_india",
  seasons: ["Weddings", "Ganesh Chaturthi", "Navratri", "Diwali", "Raksha Bandhan", "Corporate gifting"],
};

export type SajavvatCollection = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
  image: Photo;
  ink: Ink;
};

export const SAJAVVAT_COLLECTIONS: SajavvatCollection[] = [
  {
    id: "wedding",
    title: "Wedding Stationery",
    blurb: "Invitations, envelopes and itineraries — including passport-style suites for destination weddings.",
    items: ["Invitation suites", "Custom envelopes", "Passport itineraries", "Welcome notes"],
    image: { src: "/images/sajavvat/stationery.webp", alt: "Passport-style destination wedding invitations" },
    ink: "cyan",
  },
  {
    id: "gifting",
    title: "Corporate & Personalised Gifting",
    blurb: "Gifts for teams, clients and family, packed in boxes that are printed, wrapped and finished to match.",
    items: ["Corporate gifts", "Personalised boxes", "Return favours", "Wedding welcome bags"],
    image: { src: "/images/sajavvat/gallery-4.webp", alt: "Luxe gift box with a satin bow" },
    ink: "magenta",
  },
  {
    id: "hampers",
    title: "Curated Hampers",
    blurb: "Diwali and Rakhi hampers, collapsible hamper bags and seasonal collections, curated end to end.",
    items: ["Diwali hampers", "Rakhi hampers", "Collapsible hamper bags", "Seasonal collections"],
    image: { src: "/images/sajavvat/gifting.webp", alt: "Diwali gift hamper basket by Sajavvat" },
    ink: "yellow",
  },
  {
    id: "event",
    title: "Event Stationery & Celebration Essentials",
    blurb: "Event stationery, decorative rangoli and Ganpati decor — the printed pieces that set the scene.",
    items: ["Event stationery", "Decorative rangoli", "Ganpati decor", "Danglers & toran"],
    image: { src: "/images/sajavvat/decor.webp", alt: "Peacock-themed Ganpati decor setup by Sajavvat" },
    ink: "cyan",
  },
];

export const SAJAVVAT_FEATURE: Photo = {
  src: "/images/sajavvat/ganesh-rangoli.webp",
  alt: "Printed Ganesh rangoli with marigolds and diyas",
};

export const SAJAVVAT_GALLERY: Photo[] = [
  { src: "/images/sajavvat/gallery-1.webp", alt: "Lotus and cow pichwai-print envelopes" },
  { src: "/images/sajavvat/gallery-2.webp", alt: "Scallop-edged note for a destination wedding" },
  { src: "/images/sajavvat/gallery-3.webp", alt: "Lotus-themed Ganpati decor" },
  { src: "/images/sajavvat/conversation-passport.webp", alt: "Conversation Passport event stationery" },
  { src: "/images/sajavvat/gallery-5.webp", alt: "Peacock and palace printed envelopes" },
  { src: "/images/sajavvat/gallery-6.webp", alt: "Wedding welcome bags with printed schedule" },
];

/** Quick picks on the enquiry ticket. */
export const ENQUIRY_PICKS = ["Backdrops & branding","Signage", "Labels & stickers", "Packaging", "Wedding stationery", "Hampers"];
