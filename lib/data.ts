// ─── SITE ─────────────────────────────────────────────────────────
export const SITE = {
  url: "https://vishaloffset.vercel.app",
  name: "Vishal Offset",
  description:
    "A three-generation offset and digital press on Ajwa Road, Vadodara. Business cards to hoardings — printed, finished and delivered under one roof since 1983.",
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

// ─── PHOTOS ───────────────────────────────────────────────────────
// All photos come from @vishal_offset and @sajavvat_india, cropped and
// upscaled into /public/images. See docs/photos.md for the source posts.
export type Photo = { src: string; alt: string };

export const HERO_PROOFS: { ink: Ink; photo: Photo }[] = [
  { ink: "magenta", photo: { src: "/images/press/ink-rollers.webp", alt: "Magenta and yellow ink on the offset press rollers" } },
  { ink: "cyan", photo: { src: "/images/sajavvat/peacock-envelopes.webp", alt: "Printed peacock and palace envelopes by Sajavvat" } },
  { ink: "yellow", photo: { src: "/images/press/digital-press-head.webp", alt: "Digital press print head with cyan, magenta and yellow inks" } },
];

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

export const MATERIALS = ["Coated paper", "Textured stock", "Recyclable kraft", "Vinyl", "Flex", "Translite", "Canvas", "Silver foil", "Gold foil", "Satin"];

export const EQUIPMENT = [
  "High-speed offset press", "Multi-colour Image Runner", "Roland eco-solvent 5 ft",
  "Auto insert folder", "Program cutter", "UV coater", "Die-cutting & creasing",
  "Lamination", "Spiral binding", "Saddle stitching",
];

/** Real shots from the press floor, shown on /services. */
export const PRESS_FLOOR: Photo[] = [
  { src: "/images/press/floor-wide.webp", alt: "The offset press floor on Ajwa Road" },
  { src: "/images/press/floor-press-run.webp", alt: "Sheets running through the high-speed press" },
  { src: "/images/press/floor-paper-stacks.webp", alt: "Stacks of printed sheets ready for finishing" },
  { src: "/images/press/floor-guillotine.webp", alt: "A stack trimmed on the program cutter" },
  { src: "/images/press/floor-cutter-panel.webp", alt: "Setting a cut on the programmable cutter" },
  { src: "/images/press/floor-paper-bay.webp", alt: "Paper stock bay beside the presses" },
];

// ─── WORK (from @vishal_offset) ───────────────────────────────────
export type WorkItem = { title: string; spec: string; image: string; ink: Ink };

export const WORK: WorkItem[] = [
  { title: "Gold-foil art card",      spec: "Gold foiling · illustrated print", ink: "yellow",  image: "/images/press/work-gold-foil-card.webp" },
  { title: "Rigid drawer box",        spec: "Premium skincare packaging",       ink: "cyan",    image: "/images/press/work-drawer-box.webp" },
  { title: "Custom sticker sheets",   spec: "Die-cut labels · branding",        ink: "magenta", image: "/images/press/work-stickers.webp" },
  { title: "Festive retail display",  spec: "POS standee · cut-out",            ink: "yellow",  image: "/images/press/work-modak-display.webp" },
  { title: "Display box",             spec: "POS display · fashion retail",     ink: "magenta", image: "/images/press/work-display-box.webp" },
  { title: "Mall entrance hoarding",  spec: "Large format · flex",              ink: "cyan",    image: "/images/press/work-mall-hoarding.webp" },
  { title: "School booklets",         spec: "Printed · pinned · bound",         ink: "yellow",  image: "/images/press/work-booklets.webp" },
  { title: "Hospital file printing",  spec: "Offset · high-volume run",         ink: "magenta", image: "/images/press/work-file-printing.webp" },
];

// Placeholder — replace with a real client quote before launch.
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
  seasons: ["Ganesh Chaturthi", "Navratri", "Diwali", "Wedding season", "Raksha Bandhan", "Year-end gifting"],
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
    id: "stationery",
    title: "Envelopes & Event Stationery",
    blurb: "Passport-style invites for destination weddings, scallop-edged notes on textured stock, and envelopes made to match.",
    items: ["Custom envelopes", "Destination invites", "Scallop notes", "Welcome bags"],
    image: { src: "/images/sajavvat/stationery.webp", alt: "Passport-style destination wedding invitations" },
    ink: "cyan",
  },
  {
    id: "decor",
    title: "Festive Decor",
    blurb: "Rangoli, reimagined as ready-to-place printed pieces. Ganpati setups and danglers in jasud, lotus and peacock motifs.",
    items: ["Decorative rangoli", "Ganpati decor", "Danglers & toran", "DIY kits"],
    image: { src: "/images/sajavvat/decor.webp", alt: "Peacock-themed Ganpati decor setup by Sajavvat" },
    ink: "magenta",
  },
  {
    id: "gifting",
    title: "Hampers & Gifting",
    blurb: "Diwali and Rakhi hampers, collapsible hamper bags and custom boxes — for your team, your clients and your family.",
    items: ["Diwali hampers", "Rakhi hampers", "Collapsible bags", "Corporate gifting"],
    image: { src: "/images/sajavvat/gifting.webp", alt: "Diwali gift hamper basket by Sajavvat" },
    ink: "yellow",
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
  { src: "/images/sajavvat/gallery-4.webp", alt: "Luxe Rakhi hamper box with satin bow" },
  { src: "/images/sajavvat/gallery-5.webp", alt: "Peacock and palace printed envelopes" },
  { src: "/images/sajavvat/gallery-6.webp", alt: "Wedding welcome bags with printed schedule" },
];

// ─── LEGACY ───────────────────────────────────────────────────────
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
    bio: "Carrying the craft forward — and the creative mind behind Sajavvat, the press's wing for envelopes, decor and gifting.",
    ink: "yellow",
  },
];
