import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationHeadline from "@/components/RegistrationHeadline";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import JobTicket from "@/components/JobTicket";
import { ClientList, ProjectTile } from "@/components/Story";
import { ColorBar, CropMarks, InkVenn, RegMark, Slug } from "@/components/Print";
import {
  BRAND_LINE, FAMILY, HERO_COMPOSITION, INK_BG, INK_SHADOW, INK_TEXT, LEGACY_PILLARS, PROJECTS, PROMISE,
  SAJAVVAT, SAJAVVAT_COLLECTIONS, SAJAVVAT_FEATURE, SELECTED_WORK, VERTICALS,
} from "@/lib/data";

const h2 = "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]";

export default function HomePage() {
  const largeFormat = PROJECTS.filter((p) => p.vertical === "large-format").slice(0, 6);
  const printing = PROJECTS.filter((p) => p.vertical === "printing").slice(0, 3);
  const [main, mall, sheets, sajavvat] = HERO_COMPOSITION;

  return (
    <>
      <Navbar />
      <main>
        {/* ── 1. HERO — legacy headline beside printed output in action ── */}
        <section className="relative min-h-[100svh] flex flex-col pt-24 lg:pt-28 overflow-hidden">
          <div aria-hidden className="absolute inset-0 paper-grain opacity-[0.35] pointer-events-none" />
          <div aria-hidden className="absolute -right-24 top-24 w-[420px] h-[420px] rounded-full halftone text-cyan/30 pointer-events-none" />

          <div className="relative flex-1 max-w-7xl w-full mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-12 items-center py-10">
            <CropMarks />

            <div className="lg:col-span-6 relative">
              <Slug className="text-ink/55 mb-8 flex items-center gap-2">
                <RegMark className="w-3.5 h-3.5 shrink-0" /> {BRAND_LINE}
              </Slug>

              <RegistrationHeadline
                text={"Three generations.\nEvery scale\nof print."}
                className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[clamp(3.2rem,7.2vw,6.8rem)]"
              />

              <Reveal delay={0.9}>
                <p className="mt-8 max-w-xl text-lg lg:text-xl leading-relaxed text-ink/70">
                  From a stage-sized backdrop to the envelope in your hand, Vishal Offset has been turning ideas into
                  things you can touch since 1983.
                </p>
                <p className="mt-4 font-serif italic text-2xl text-ink/80">{PROMISE}</p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-ink text-paper font-semibold text-lg hover:bg-magenta transition-colors"
                  >
                    Start a project <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-2 h-14 px-2 font-semibold text-lg underline decoration-magenta decoration-[3px] underline-offset-[6px] hover:text-magenta transition-colors"
                  >
                    See our work
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Phones: the same composition as a compact overlapping strip */}
            <Reveal delay={0.4} className="md:hidden relative h-[230px] -mx-1">
              {HERO_COMPOSITION.map((c, i) => (
                <div
                  key={c.photo.src}
                  className={`absolute top-0 w-[42%] aspect-[4/5] overflow-hidden bg-paper-2 ${INK_SHADOW[c.ink]}`}
                  style={{ left: `${i * 19}%`, top: i % 2 ? 22 : 0, transform: `rotate(${[-4, 3, -2, 5][i]}deg)`, zIndex: i === 0 ? 10 : i }}
                >
                  <SmartImage src={c.photo.src} alt={c.photo.alt} className="w-full h-full object-cover" />
                </div>
              ))}
            </Reveal>

            {/* One oversized composition: display installation, mall branding, sheets, a glimpse of Sajavvat */}
            <div className="lg:col-span-6 relative h-[440px] sm:h-[560px] hidden md:block">
              <Reveal delay={0.35} y={40} className="absolute left-[8%] top-0 w-[58%] -rotate-[3deg] z-10">
                <div className={`aspect-[4/5] overflow-hidden bg-paper-2 ${INK_SHADOW[main.ink]}`}>
                  <SmartImage src={main.photo.src} alt={main.photo.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.5} y={40} className="absolute right-0 top-10 w-[44%] rotate-[4deg]">
                <div className={`aspect-[4/5] overflow-hidden bg-paper-2 ${INK_SHADOW[mall.ink]}`}>
                  <SmartImage src={mall.photo.src} alt={mall.photo.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.65} y={40} className="absolute right-[6%] bottom-0 w-[38%] -rotate-[2deg] z-20">
                <div className={`aspect-square overflow-hidden bg-paper-2 ${INK_SHADOW[sheets.ink]}`}>
                  <SmartImage src={sheets.photo.src} alt={sheets.photo.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.8} y={40} className="absolute left-0 bottom-6 w-[30%] rotate-[5deg] z-20">
                <div className={`aspect-[4/3] overflow-hidden bg-paper-2 ${INK_SHADOW[sajavvat.ink]}`}>
                  <SmartImage src={sajavvat.photo.src} alt={sajavvat.photo.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Evidence, not percentages */}
          <div className="relative border-t border-ink/15">
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ["1983", "Founded on Ajwa Road"],
                ["40+", "Years of printing"],
                ["3", "Generations of the family"],
                ["3", "Business lines, one roof"],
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

        {/* ── 2. OUR CAPABILITIES — three verticals ──────────────── */}
        <section className="py-24 lg:py-32 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-14 max-w-3xl">
              <Slug className="text-magenta mb-4">Our capabilities</Slug>
              <h2 className={h2}>One press. Three ways to work with us.</h2>
            </Reveal>

            <div className="grid lg:grid-cols-3 gap-6">
              {VERTICALS.map((v, i) => (
                <Reveal key={v.id} delay={i * 0.08} y={20}>
                  <Link href={v.href} className="group flex flex-col h-full bg-paper border-2 border-ink transition-transform duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-ink)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SmartImage src={v.image.src} alt={v.image.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span aria-hidden className={`absolute left-0 top-0 h-2 w-full ${INK_BG[v.ink]}`} />
                    </div>
                    <div className="flex-1 flex flex-col p-6">
                      <span className="font-mono text-xs tracking-[0.18em] text-ink/50">{v.number}</span>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight leading-tight">{v.title}</h3>
                      <p className="mt-3 text-ink/70 leading-relaxed">{v.lede}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {v.applications.slice(0, 4).map((a) => (
                          <li key={a} className="px-3 py-1 rounded-full bg-paper-2 text-sm">{a}</li>
                        ))}
                      </ul>
                      <span className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold group-hover:text-magenta transition-colors">
                        Explore <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. LARGE FORMAT SHOWCASE ──────────────────────────── */}
        <section className="py-24 lg:py-32 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="max-w-3xl">
                <Slug className="text-magenta mb-4">Large format & signage</Slug>
                <h2 className={h2}>Any space. Any setup. Made to stand out.</h2>
                <p className="mt-6 text-lg text-paper/70 leading-relaxed max-w-2xl">
                  Stage backdrops, brand launches, exhibition stalls, storefronts, hoardings and signage — whatever the
                  landscape, we print it in-house on our eco-solvent wide-format line and finish it to go up on time.
                </p>
              </div>
              <Link href="/large-format" className="inline-flex items-center gap-2 font-semibold text-yellow hover:text-paper transition-colors shrink-0">
                Large format & signage <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
              {largeFormat.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 0.06} y={18}>
                  <ProjectTile p={p} dark />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. COMMERCIAL PRINTING & PACKAGING ────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14">
            <Reveal className="lg:col-span-4">
              <Slug className="text-cyan mb-4">Commercial printing & packaging</Slug>
              <h2 className={h2}>The print a business runs on.</h2>
              <p className="mt-6 text-lg text-ink/70 leading-relaxed">
                Labels, pharma inserts, collateral and premium boxes — offset for volume, digital for short runs,
                and every finish under the same roof.
              </p>
              <ul className="mt-8 space-y-2.5">
                {VERTICALS.find((v) => v.id === "printing")!.applications.map((a) => (
                  <li key={a} className="flex items-center gap-3">
                    <RegMark className="w-3.5 h-3.5 text-cyan shrink-0" /> {a}
                  </li>
                ))}
              </ul>
              <Link href="/printing-packaging" className="mt-8 inline-flex items-center gap-2 font-semibold hover:text-magenta transition-colors">
                Printing & packaging <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8 content-start">
              {printing.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08} y={18}>
                  <ProjectTile p={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. SAJAVVAT — the creative studio ─────────────────── */}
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
                  <SmartImage src={SAJAVVAT_FEATURE.src} alt={SAJAVVAT_FEATURE.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
              <Reveal delay={0.15} y={40} className="absolute right-0 bottom-0 w-[52%] rotate-[5deg]">
                <div className="aspect-square overflow-hidden shadow-[12px_12px_0_0_var(--color-ink)]">
                  <SmartImage src={SAJAVVAT_COLLECTIONS[0].image.src} alt={SAJAVVAT_COLLECTIONS[0].image.alt} className="w-full h-full object-cover" />
                </div>
              </Reveal>
            </div>
          </div>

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

        {/* ── 6. OUR LEGACY ─────────────────────────────────────── */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-center">
            <Reveal className="lg:col-span-5 flex justify-center">
              <InkVenn people={FAMILY} />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <Slug className="text-magenta mb-4">Our legacy</Slug>
              <h2 className={h2}>
                Since 1983.
                <br />
                Three generations.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/70 max-w-xl">
                Mr. Vishal Nimbalkar and his father Jaisingh started the press together. Today the third generation,
                Durva, has joined. Forty years on, what matters isn&rsquo;t the number — it&rsquo;s what it built.
              </p>
              <dl className="mt-8 grid sm:grid-cols-3 gap-6">
                {LEGACY_PILLARS.map((p) => (
                  <div key={p.word}>
                    <dt className={`font-display text-2xl font-extrabold tracking-tight ${INK_TEXT[p.ink]}`}>{p.word}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink/65">{p.desc}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-lg hover:text-magenta transition-colors">
                Read our story <ArrowRight className="w-5 h-5" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── 7. SELECTED WORK & ENQUIRIES ──────────────────────── */}
        <section className="py-24 lg:py-28 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <Slug className="text-magenta mb-4">Selected work</Slug>
                <h2 className={h2}>Who we&rsquo;ve made it for.</h2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-2 font-semibold hover:text-magenta transition-colors shrink-0">
                All our work <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
              {SELECTED_WORK.slice(0, 5).map((p, i) => (
                <Reveal key={p.title} delay={(i % 5) * 0.05} y={16}>
                  <ProjectTile p={p} />
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-16">
              <ClientList />
            </Reveal>
          </div>
        </section>

        <section id="enquire" className="py-24 lg:py-32 bg-yellow">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-start">
            <Reveal className="lg:col-span-5">
              <Slug className="text-ink/60 mb-4">Start a project</Slug>
              <h2 className={h2}>Tell us what you need made.</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75 max-w-md">
                An event backdrop, a packaging run or a wedding suite — fill in the ticket and it lands straight in our
                WhatsApp. We&rsquo;ll come back with a price and the next steps.
              </p>
              <Link href="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold hover:underline underline-offset-4">
                Visit or call the press <ArrowRight className="w-4 h-4" />
              </Link>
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
