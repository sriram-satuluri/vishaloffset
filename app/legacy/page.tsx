import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationHeadline from "@/components/RegistrationHeadline";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { ColorBar, CropMarks, InkVenn, RegMark, Slug } from "@/components/Print";
import { FAMILY, INK_BG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Legacy — Three Generations of Printing",
  description:
    "Vishal Offset was co-founded in 1998 by Mr. Vishal Nimbalkar and his father Jaisingh Nimbalkar. Today the third generation, Durva, has joined the press.",
  alternates: { canonical: "/legacy" },
};

const ink = { J: "text-cyan", V: "text-magenta", D: "text-[#B89500]" } as const;

export default function LegacyPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
          <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-10 grid lg:grid-cols-12 gap-14 items-center">
            <CropMarks />
            <div className="lg:col-span-7">
              <Slug className="text-ink/55 mb-8 flex items-center gap-2">
                <RegMark className="w-3.5 h-3.5" /> Our legacy · Since 1998
              </Slug>
              <RegistrationHeadline
                text={"Three generations.\nOne press."}
                className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[clamp(3rem,7.6vw,6.8rem)]"
              />
              <Reveal delay={0.8}>
                <p className="mt-8 max-w-xl text-lg lg:text-xl leading-relaxed text-ink/70">
                  Like the three inks that make every colour, it took all three of them to make this press.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.3} className="lg:col-span-5 flex justify-center">
              <InkVenn people={FAMILY} />
            </Reveal>
          </div>
          <ColorBar className="mt-10" />
        </section>

        {/* Story */}
        <section className="pb-24 lg:pb-32">
          <div className="max-w-3xl mx-auto px-5 lg:px-10 space-y-8">
            <Reveal>
              <p className="font-display text-[clamp(1.6rem,3vw,2.3rem)] font-bold tracking-tight leading-[1.25]">
                In 1998, a father and son set up a press together on Ajwa Road —{" "}
                <span className={ink.J}>Jaisingh</span> and <span className={ink.V}>Vishal Nimbalkar</span>, side by
                side at the same machine.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink/75">
                Twenty-five years on, Mr. Vishal Nimbalkar still checks every premium run himself and walks the
                floor at the start and end of each day. The machines have changed. The standard he and his father
                set on day one hasn&rsquo;t.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink/75">
                Now the third generation has joined. <span className={`font-semibold ${ink.D}`}>Durva Nimbalkar</span>{" "}
                is carrying the craft forward — and leads{" "}
                <Link href="/sajavvat" className="font-serif italic text-2xl text-magenta underline decoration-2 underline-offset-4">
                  Sajavvat
                </Link>
                , the press&rsquo;s creative wing for envelopes, festive decor and gifting.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Press photo */}
        <section>
          <Reveal className="relative h-[46vh] min-h-[320px] overflow-hidden">
            <SmartImage
              src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1800&q=80&auto=format&fit=crop"
              alt="On the press floor"
              className="absolute inset-0 w-full h-full object-cover"
            />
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
                      <span
                        className={`absolute right-6 -bottom-6 font-serif italic text-[9rem] leading-none ${
                          m.ink === "magenta" ? "text-paper" : "text-ink"
                        }`}
                      >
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

        {/* CTA */}
        <section className="py-20 bg-magenta text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2rem,4.5vw,3.5rem)]">
              Come see the press running.
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/#visit" className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-yellow text-ink font-semibold text-lg hover:bg-paper transition-colors">
                Find us <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/#quote" className="inline-flex items-center h-14 px-8 rounded-full border-2 border-paper/50 font-semibold text-lg hover:border-paper transition-colors">
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
