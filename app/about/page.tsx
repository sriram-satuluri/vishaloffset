import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { EnquireBand, PageHero } from "@/components/Story";
import { InkVenn, Slug } from "@/components/Print";
import { BRAND_LINE, FAMILY, INK_BG, INK_TEXT, LEGACY_PILLARS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Since 1983, Three Generations",
  description:
    "Vishal Offset was started in 1983 by Mr. Vishal Nimbalkar and his father Jaisingh Nimbalkar. Today the third generation, Durva, has joined the press.",
  alternates: { canonical: "/about" },
};

const ink = { J: "text-cyan", V: "text-magenta", D: "text-[#B89500]" } as const;

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={`About us · ${BRAND_LINE}`}
          title={"Three generations.\nOne press."}
          lede="The years are only the start of it. What four decades built is trust, knowledge and relationships — and they've been passed down along with the press."
        />

        {/* Story */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-start">
            <Reveal className="lg:col-span-5 flex justify-center lg:sticky lg:top-28">
              <InkVenn people={FAMILY} />
            </Reveal>
            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <p className="font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold tracking-tight leading-[1.25]">
                  In 1983, a father and son set up a press together on Ajwa Road —{" "}
                  <span className={ink.J}>Jaisingh</span> and <span className={ink.V}>Vishal Nimbalkar</span>, side by
                  side at the same machine.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-lg leading-relaxed text-ink/75">
                  More than forty years on, Vishal Offset is much more than a traditional printing press. The same floor
                  now produces commercial printing and packaging, large-format backdrops and branding for events, retail and any space that needs to stand out,
                  and — through Sajavvat — wedding stationery and curated gifting.
                </p>
              </Reveal>
              <Reveal>
                <p className="text-lg leading-relaxed text-ink/75">
                  The third generation has joined. <span className={`font-semibold ${ink.D}`}>Durva Nimbalkar</span> is
                  carrying the craft forward and leads{" "}
                  <Link href="/sajavvat" className="font-serif italic text-2xl text-magenta underline decoration-2 underline-offset-4">
                    Sajavvat
                  </Link>
                  , the press&rsquo;s creative studio.
                </p>
              </Reveal>
              <Reveal>
                <dl className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-ink/15">
                  {LEGACY_PILLARS.map((p) => (
                    <div key={p.word} className="pt-4">
                      <dt className={`font-display text-3xl font-extrabold tracking-tight ${INK_TEXT[p.ink]}`}>{p.word}</dt>
                      <dd className="mt-2 leading-relaxed text-ink/70">{p.desc}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Press floor */}
        <section>
          <Reveal className="relative h-[46vh] min-h-[320px] overflow-hidden">
            <SmartImage src="/images/press/legacy-band.webp" alt="The offset presses on the Ajwa Road floor" className="absolute inset-0 w-full h-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-cyan mix-blend-multiply opacity-40" />
          </Reveal>
        </section>

        {/* The family */}
        <section className="py-24 lg:py-32 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-14">
              <Slug className="text-magenta mb-4">The family</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]">
                The people behind the plates.
              </h2>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-6">
              {FAMILY.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.1} y={24}>
                  <article className="h-full bg-paper border-2 border-ink">
                    <div className={`relative h-44 ${INK_BG[m.ink]} overflow-hidden`}>
                      <div aria-hidden className="absolute inset-0 halftone text-ink/15" />
                      <span className={`absolute right-6 -bottom-6 font-serif italic text-[9rem] leading-none ${m.ink === "magenta" ? "text-paper" : "text-ink"}`}>
                        {m.initial}
                      </span>
                      <span className={`absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.18em] ${m.ink === "magenta" ? "text-paper/80" : "text-ink/70"}`}>
                        Generation {i + 1}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-bold tracking-tight">{m.name}</h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55">{m.role}</p>
                      <p className="mt-4 text-ink/75 leading-relaxed">{m.bio}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <EnquireBand heading="Forty years of experience, on your next job." />
      </main>
      <Footer />
    </>
  );
}
