import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RegistrationHeadline from "@/components/RegistrationHeadline";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { ColorBar, CropMarks, RegMark, Slug } from "@/components/Print";
import { BRAND_LINE, CLIENTS, INK_BG, type Faq, type Project } from "@/lib/data";

/** Page opener: brand line, printed-in-register headline, one-paragraph lede. */
export function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede: string; children?: React.ReactNode }) {
  return (
    <section className="relative pt-32 lg:pt-40 overflow-hidden">
      <div aria-hidden className="absolute -right-28 top-24 w-[380px] h-[380px] rounded-full halftone text-magenta/20" />
      <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-10 lg:pb-16">
        <CropMarks />
        <Slug className="text-ink/55 mb-8 flex items-center gap-2">
          <RegMark className="w-3.5 h-3.5" /> {eyebrow}
        </Slug>
        <RegistrationHeadline
          text={title}
          className="font-display font-extrabold tracking-[-0.045em] leading-[0.92] text-[clamp(2.8rem,7.4vw,6.6rem)] max-w-5xl"
        />
        <Reveal delay={0.7}>
          <p className="mt-8 max-w-2xl text-lg lg:text-xl leading-relaxed text-ink/70">{lede}</p>
          {children}
        </Reveal>
      </div>
      <ColorBar />
    </section>
  );
}

/** The recurring brand line, set as a quiet strip. */
export function BrandLine({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${tone === "ink" ? "text-ink/55" : "text-paper/60"}`}>
      {BRAND_LINE}
    </p>
  );
}

/** A real job: photo, title and context. Brands are never named here — see ClientList. */
export function ProjectTile({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <figure className="group">
      <div className={`relative aspect-[4/5] overflow-hidden ${dark ? "bg-paper/5" : "bg-paper-2"}`}>
        <SmartImage src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span aria-hidden className={`absolute left-0 top-0 h-1.5 w-full ${INK_BG[p.ink]}`} />
      </div>
      <figcaption className="mt-3">
        <p className="font-display font-bold leading-tight">{p.title}</p>
        <p className={`mt-1 font-mono text-[10px] uppercase tracking-[0.14em] ${dark ? "text-paper/55" : "text-ink/55"}`}>
          {p.context}
        </p>
      </figcaption>
    </figure>
  );
}

/** The one place brand names appear: a plain typeset list, no logos. */
export function ClientList({ heading = "Some of the brands we've printed for" }: { heading?: string }) {
  return (
    <div className="border-t-2 border-ink pt-6">
      <Slug className="text-ink/55 mb-4">{heading}</Slug>
      <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
        {CLIENTS.map((c, i) => (
          <li key={c} className="flex items-baseline gap-8 font-display text-xl lg:text-2xl font-bold tracking-tight">
            {c}
            {i < CLIENTS.length - 1 ? <span aria-hidden className="text-magenta text-base">✦</span> : null}
          </li>
        ))}
        <li className="font-serif italic text-xl lg:text-2xl text-ink/55">and many more</li>
      </ul>
    </div>
  );
}

/** Genuinely useful questions only, rendered as native disclosure widgets (no JS). */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-bold tracking-tight">
            {f.q}
            <span aria-hidden className="text-magenta text-2xl leading-none transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-2xl text-ink/70 leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing nudge on inner pages — the single enquiry pathway. */
export function EnquireBand({ heading, ink = "cyan" }: { heading: string; ink?: "cyan" | "yellow" }) {
  return (
    <section className={`py-20 ${ink === "cyan" ? "bg-cyan" : "bg-yellow"}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2rem,4.5vw,3.5rem)] max-w-2xl">
          {heading}
        </h2>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-ink text-paper font-semibold text-lg hover:bg-magenta transition-colors shrink-0"
        >
          Start a project <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
