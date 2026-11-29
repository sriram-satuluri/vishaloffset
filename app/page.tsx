import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationHeadline from "@/components/RegistrationHeadline";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import JobTicket from "@/components/JobTicket";
import { ColorBar, CropMarks, InkVenn, RegMark, Slug } from "@/components/Print";
import {
  CONTACT, FAMILY, INK_BG, INK_HOVER_TINT, INK_SHADOW, SAJAVVAT, SAJAVVAT_COLLECTIONS,
  SERVICES, TESTIMONIAL, WORK, whatsappLink,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative min-h-[100svh] flex flex-col pt-24 lg:pt-28 overflow-hidden">
          <div aria-hidden className="absolute inset-0 paper-grain opacity-[0.35] pointer-events-none" />
          <div aria-hidden className="absolute -right-24 top-24 w-[420px] h-[420px] rounded-full halftone text-cyan/30 pointer-events-none" />

          <div className="relative flex-1 max-w-7xl w-full mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-12 items-center py-10">
            <CropMarks />

            <div className="lg:col-span-7 relative">
              <Slug className="text-ink/55 mb-8 flex items-center gap-2">
                <RegMark className="w-3.5 h-3.5" /> Offset & digital press · Vadodara · Est. 1998
              </Slug>

              <RegistrationHeadline
                text={"Prints that\nspeak volumes."}
                className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[clamp(3.4rem,8.4vw,7.6rem)]"
              />

              <Reveal delay={0.9}>
                <p className="mt-8 max-w-xl text-lg lg:text-xl leading-relaxed text-ink/70">
                  A three-generation family press on Ajwa Road. Business cards to 60-foot hoardings —
                  printed, finished and delivered under one roof.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="#quote"
                    className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-ink text-paper font-semibold text-lg hover:bg-magenta transition-colors"
                  >
                    Start a print job <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/sajavvat"
                    className="inline-flex items-center gap-2 h-14 px-2 font-semibold text-lg underline decoration-magenta decoration-[3px] underline-offset-[6px] hover:text-magenta transition-colors"
                  >
                    Explore Sajavvat
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Stack of printed proofs, each with an ink offset */}
            <div className="lg:col-span-5 relative h-[380px] sm:h-[460px] hidden md:block">
              <Reveal delay={0.4} y={40} className="absolute right-6 top-0 w-[62%] rotate-[5deg]">
                <div className={`aspect-[4/5] overflow-hidden bg-paper-2 ${INK_SHADOW.magenta}`}>
                  <SmartImage src={WORK[2].image} alt="Wedding invitation suite" className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.55} y={40} className="absolute left-0 top-24 w-[58%] -rotate-[6deg]">
                <div className={`aspect-[4/3] overflow-hidden bg-paper-2 ${INK_SHADOW.cyan}`}>
                  <SmartImage src={WORK[0].image} alt="Gold foil business cards" className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.7} y={40} className="absolute right-12 bottom-0 w-[46%] rotate-[2deg]">
                <div className={`aspect-square overflow-hidden bg-paper-2 ${INK_SHADOW.yellow}`}>
                  <SmartImage src={SAJAVVAT_COLLECTIONS[2].fallback} alt="Sajavvat gift hamper" className="w-full h-full object-cover" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Facts strip */}
          <div className="relative border-t border-ink/15">
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ["1998", "Founded on Ajwa Road"],
                ["3", "Generations at the press"],
                ["9", "Print services in-house"],
                ["1 day", "Quote turnaround"],
              ].map(([n, l]) => (
                <div key={l} className="flex items-baseline gap-3">
                  <span className="font-display text-2xl font-extrabold tracking-tight">{n}</span>
                  <span className="text-sm text-ink/60">{l}</span>
                </div>
              ))}
            </div>
            <ColorBar />
          </div>
        </section>

        {/* ── WHAT WE PRINT ────────────────────────────────────── */}
        <section className="py-24 lg:py-32 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <Slug className="text-magenta mb-4">What we print</Slug>
                <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)] max-w-3xl">
                  If it holds ink, we&rsquo;ve probably printed it.
                </h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 font-semibold hover:text-magenta transition-colors shrink-0">
                All services <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-ink">
              {SERVICES.map((s, i) => (
                <Reveal key={s.num} delay={(i % 3) * 0.06} y={16}>
                  <Link
                    href="/services"
                    className={`group relative flex flex-col h-full min-h-[220px] p-7 border-r-2 border-b-2 border-ink bg-paper transition-colors duration-300 ${INK_HOVER_TINT[s.ink]}`}
                  >
                    <span className={`absolute top-0 left-0 right-0 h-2 ${INK_BG[s.ink]}`} />
                    <span className="font-mono text-xs tracking-[0.18em] text-ink/50 mt-2">№ {s.num}</span>
                    <h3 className="mt-auto font-display text-[1.7rem] font-bold tracking-tight leading-tight">{s.title}</h3>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/55">{s.spec}</p>
                    <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── WORK ─────────────────────────────────────────────── */}
        <section id="work" className="py-24 lg:py-32 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-14">
              <Slug className="text-yellow mb-4">Off the press</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]">
                Recent work.
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[230px] gap-3">
              {WORK.map((w, i) => (
                <Reveal key={w.title} delay={(i % 4) * 0.06} className={`${w.span} group relative overflow-hidden bg-paper/5`}>
                  <SmartImage src={w.image} alt={w.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden className={`absolute inset-0 ${INK_BG[w.ink]} mix-blend-multiply opacity-0 group-hover:opacity-70 transition-opacity duration-500`} />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink/85 to-transparent">
                    <p className="font-display font-bold leading-tight">{w.title}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-paper/70 mt-1">{w.spec}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-20 max-w-3xl">
              <blockquote className="font-serif italic text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.2]">
                &ldquo;{TESTIMONIAL.text}&rdquo;
              </blockquote>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-paper/60">
                {TESTIMONIAL.name} · {TESTIMONIAL.company}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── SAJAVVAT ─────────────────────────────────────────── */}
        <section className="relative bg-magenta text-paper overflow-hidden">
          <div aria-hidden className="absolute -left-20 -bottom-20 w-[380px] h-[380px] rounded-full halftone text-yellow/40" />
          <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <Slug className="text-yellow mb-6">{SAJAVVAT.tagline}</Slug>
              <h2 className="font-serif italic leading-[0.85] text-[clamp(4.5rem,11vw,9rem)]">Sajavvat</h2>
              <p className="mt-6 font-display text-2xl lg:text-3xl font-bold tracking-tight leading-snug max-w-lg">
                {SAJAVVAT.promise}
              </p>
              <p className="mt-4 text-lg text-paper/85 max-w-lg leading-relaxed">{SAJAVVAT.intro}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {SAJAVVAT_COLLECTIONS.map((c) => (
                  <span key={c.id} className="px-4 py-2 rounded-full border border-paper/40 text-sm font-medium">
                    {c.title}
                  </span>
                ))}
              </div>
              <Link
                href="/sajavvat"
                className="mt-10 inline-flex items-center gap-2 h-14 px-8 rounded-full bg-yellow text-ink font-semibold text-lg hover:bg-paper transition-colors"
              >
                Step inside Sajavvat <ArrowRight className="w-5 h-5" />
              </Link>
            </Reveal>

            <div className="lg:col-span-6 relative h-[420px] sm:h-[500px]">
              <Reveal y={40} className="absolute left-0 top-0 w-[62%] -rotate-[4deg]">
                <div className="aspect-[4/5] overflow-hidden shadow-[12px_12px_0_0_var(--color-yellow)]">
                  <SmartImage src={SAJAVVAT_COLLECTIONS[1].image} fallback={SAJAVVAT_COLLECTIONS[1].fallback} alt="Sajavvat festive decor" className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.15} y={40} className="absolute right-0 bottom-0 w-[52%] rotate-[5deg]">
                <div className="aspect-square overflow-hidden shadow-[12px_12px_0_0_var(--color-ink)]">
                  <SmartImage src={SAJAVVAT_COLLECTIONS[0].image} fallback={SAJAVVAT_COLLECTIONS[0].fallback} alt="Sajavvat event stationery" className="w-full h-full object-cover" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Seasons ticker */}
          <div className="relative border-t border-paper/25 py-4 overflow-hidden">
            <div className="flex whitespace-nowrap anim-marquee w-max">
              {[...SAJAVVAT.seasons, ...SAJAVVAT.seasons, ...SAJAVVAT.seasons, ...SAJAVVAT.seasons].map((s, i) => (
                <span key={i} className="font-display text-xl font-bold px-6">
                  {s} <span className="text-yellow ml-6">✦</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── LEGACY ───────────────────────────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-center">
            <Reveal className="lg:col-span-5 flex justify-center">
              <InkVenn people={FAMILY} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <Slug className="text-magenta mb-4">Our legacy</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]">
                Three generations.
                <br />
                One press.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/70 max-w-xl">
                In 1998, Mr. Vishal Nimbalkar and his father Jaisingh started the press together. Today
                the third generation, Durva, has joined — and the standard set on day one hasn&rsquo;t moved.
              </p>
              <Link href="/legacy" className="mt-8 inline-flex items-center gap-2 font-semibold text-lg hover:text-magenta transition-colors">
                Read our story <ArrowRight className="w-5 h-5" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── QUOTE ────────────────────────────────────────────── */}
        <section id="quote" className="py-24 lg:py-32 bg-yellow">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-start">
            <Reveal className="lg:col-span-5">
              <Slug className="text-ink/60 mb-4">Get a quote</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]">
                Got something to print?
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75 max-w-md">
                Fill in the ticket and it lands straight in our WhatsApp. We reply with a price and a proof
                plan within one working day.
              </p>
              <div className="mt-10 space-y-2 text-lg">
                <a href={whatsappLink("Hi Vishal Offset!")} target="_blank" rel="noopener noreferrer" className="block font-semibold hover:underline underline-offset-4">
                  WhatsApp · {CONTACT.phone1}
                </a>
                <a href={`mailto:${CONTACT.email}`} className="block hover:underline underline-offset-4 break-all">
                  {CONTACT.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <JobTicket />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
