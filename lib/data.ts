// ─── SITE ─────────────────────────────────────────────────────────
export const SITE = {
  url: "https://vishaloffset.vercel.app",
  name: "Vishal Offset",
  description:
    "A three-generation offset and digital press on Ajwa Road, Vadodara. Business cards to hoardings — printed, finished and delivered under one roof since 1998.",
};

// The four process inks. Every accent on the site is one of these.
export type Ink = "cyan" | "magenta" | "yellow";

// Tailwind needs full class names in source, so map ink → classes here.
export const INK_BG: Record<Ink, string> = {
  cyan: "bg-cyan",
  magenta: "bg-magenta",
  yellow: "bg-yellow",
};
export const INK_TEXT_ON: Record<Ink, string> = {
  cyan: "text-ink",
  magenta: "text-paper",
  yellow: "text-ink",
};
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

// ─── NAVIGATION ───────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#work" },
  { label: "Sajavvat", href: "/sajavvat" },
  { label: "Legacy", href: "/legacy" },
];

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

// ─── SERVICES ─────────────────────────────────────────────────────
export type Service = { num: string; title: string; desc: string; spec: string; ink: Ink };

export const SERVICES: Service[] = [
  { num: "01", ink: "cyan",    title: "Business Cards",          spec: "300–600 gsm · foil · spot UV · soft-touch", desc: "The first thing a client holds. We make it heavy enough to remember." },
  { num: "02", ink: "magenta", title: "Calendars",               spec: "Wall · desk · pocket · wiro-bound",         desc: "Twelve months of your brand on someone's desk." },
  { num: "03", ink: "yellow",  title: "Pamphlets & Flyers",      spec: "A6–A3 · 90–170 gsm · one or both sides",    desc: "Fast runs, crisp colour, ready for the event." },
  { num: "04", ink: "cyan",    title: "Brochures & Catalogues",  spec: "Folded · saddle-stitch · perfect-bound",    desc: "Your whole story, bound properly." },
  { num: "05", ink: "magenta", title: "Large Format",            spec: "Flex · vinyl · standees · up to 60 ft",     desc: "Hoardings and standees that read from across the road." },
  { num: "06", ink: "yellow",  title: "Vinyl, Translite & Canvas", spec: "Backlit · wraps · fine-art canvas",       desc: "Retail displays that glow, wrap and last." },
  { num: "07", ink: "cyan",    title: "Specialty Finishes",      spec: "Hot foil · emboss · deboss · spot UV",      desc: "The details people run their thumb over." },
  { num: "08", ink: "magenta", title: "Variable Data",           spec: "Names · numbers · QR · runs from 1 copy",   desc: "Every copy different. Every copy right." },
  { num: "09", ink: "yellow",  title: "Post-Print Finishing",    spec: "Lamination · die-cut · crease · binding",   desc: "Finished in-house, so nothing leaves half-done." },
];

export const MATERIALS = ["Coated paper", "Textured stock", "Vinyl", "Flex", "Translite", "Canvas", "Silver foil", "Gold foil", "Satin"];

export const EQUIPMENT = [
  "High-speed offset press", "Multi-colour Image Runner", "Roland eco-solvent 5 ft",
  "Auto insert folder", "Program cutter", "UV coater", "Die-cutting & creasing",
  "Lamination", "Spiral binding", "Saddle stitching",
];

// ─── WORK (bento gallery) ─────────────────────────────────────────
export type WorkItem = { title: string; spec: string; image: string; span: string; ink: Ink };

export const WORK: WorkItem[] = [
  { title: "Gold foil business cards", spec: "400 gsm black · hot foil", ink: "yellow",  span: "md:col-span-2 md:row-span-2", image: "https://images.unsplash.com/photo-1599008633840-052c7f756385?w=1200&q=80&auto=format&fit=crop" },
  { title: "Corporate annual report",  spec: "48 pp · foil hardcover",   ink: "cyan",    span: "",                            image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80&auto=format&fit=crop" },
  { title: "Wedding invitation suite", spec: "350 gsm · silver foil",    ink: "magenta", span: "",                            image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&auto=format&fit=crop" },
  { title: "Tri-fold brochure",        spec: "170 gsm · soft-touch",     ink: "cyan",    span: "",                            image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80&auto=format&fit=crop" },
  { title: "Backlit translite",        spec: "200 mic film · LED",       ink: "yellow",  span: "",                            image: "https://images.unsplash.com/photo-1492724724894-7464c27d0ceb?w=800&q=80&auto=format&fit=crop" },
  // Last tile spans the full row — a panoramic slot suits a hoarding.
  { title: "Outdoor hoarding",         spec: "40 × 10 ft · flex",        ink: "magenta", span: "col-span-2 md:col-span-4",    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1800&q=80&auto=format&fit=crop" },
];

export const TESTIMONIAL = {
  text: "Eight years in, and they still catch colour issues before we do. We don't send print anywhere else.",
  name: "Priya Desai",
  company: "Desai Fashion House",
};

// ─── SAJAVVAT ─────────────────────────────────────────────────────
export const SAJAVVAT = {
  name: "Sajavvat",
  tagline: "The creative wing of Vishal Offset",
  promise: "Gifting that doesn't look like everyone else's.",
  intro:
    "Custom envelopes, festive decor and hampers — designed in Vadodara and printed on our own press, for the days worth dressing up.",
  handle: "@sajavvat_india",
  seasons: ["Ganesh Chaturthi", "Navratri", "Diwali", "Wedding season", "Year-end gifting", "Birthdays"],
};

export type SajavvatCollection = {
  id: string;
  title: string;
  blurb: string;
  items: string[];
  image: string;    // drop a real photo at this path to replace the fallback
  fallback: string;
  ink: Ink;
};

export const SAJAVVAT_COLLECTIONS: SajavvatCollection[] = [
  {
    id: "stationery",
    title: "Envelopes & Event Stationery",
    blurb: "Passport-style invites for destination weddings, scallop-edged notes on textured stock, and envelopes made to match.",
    items: ["Custom envelopes", "Destination invites", "Scallop notes", "Place cards"],
    image: "/sajavvat/stationery.jpg",
    fallback: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=1200&q=80&auto=format&fit=crop",
    ink: "cyan",
  },
  {
    id: "decor",
    title: "Festive Decor",
    blurb: "Rangoli, reimagined as ready-to-place printed pieces. Ganpati danglers in jasud and swastik motifs. Festive corners, sorted.",
    items: ["Decorative rangoli", "Ganpati danglers", "Toran & corners", "DIY kits"],
    image: "/sajavvat/decor.jpg",
    fallback: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=80&auto=format&fit=crop",
    ink: "magenta",
  },
  {
    id: "gifting",
    title: "Hampers & Gifting",
    blurb: "Diwali hamper collections, collapsible hamper bags and custom boxes — for your team, your clients and your family.",
    items: ["Diwali hampers", "Collapsible bags", "Corporate gifting", "Custom boxes"],
    image: "/sajavvat/gifting.jpg",
    fallback: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200&q=80&auto=format&fit=crop",
    ink: "yellow",
  },
];

export const SAJAVVAT_GALLERY_FALLBACKS = [
  "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa?w=800&q=80&auto=format&fit=crop",
];

// ─── LEGACY ───────────────────────────────────────────────────────
export type FamilyMember = { initial: string; name: string; role: string; bio: string; ink: Ink };

export const FAMILY: FamilyMember[] = [
  {
    initial: "J",
    name: "Jaisingh Nimbalkar",
    role: "Co-founder · First generation",
    bio: "Set up the press with his son in 1998. The patience and precision he brought to the floor still set the standard.",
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
    bio: "Carrying the craft forward — and the creative mind behind Sajavvat, the press's wing for envelopes, decor and gifting.",
    ink: "yellow",
  },
];
