import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationHeadline from "@/components/RegistrationHeadline";
import Reveal from "@/components/Reveal";
import { ColorBar, CropMarks, RegMark, Slug } from "@/components/Print";
import SmartImage from "@/components/SmartImage";
import { EQUIPMENT, INK_BG, MATERIALS, PRESS_FLOOR, SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Printing Services",
  description:
    "Business cards, calendars, brochures, large format, foil and specialty finishes, variable data and in-house finishing — offset and digital printing in Vadodara.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 lg:pt-40 pb-20 overflow-hidden">
          <div aria-hidden className="absolute -left-28 top-20 w-[380px] h-[380px] rounded-full halftone text-magenta/25" />
          <div className="relative max-w-7xl mx-auto px-5 lg:px-10 py-10">
            <CropMarks />
            <Slug className="text-ink/55 mb-8 flex items-center gap-2">
              <RegMark className="w-3.5 h-3.5" /> Services · Nine in-house
            </Slug>
            <RegistrationHeadline
              text={"Nine ways to put\nink on paper."}
              className="font-display font-extrabold tracking-[-0.045em] leading-[0.9] text-[clamp(3rem,8vw,7rem)]"
            />
            <Reveal delay={0.8}>
              <p className="mt-8 max-w-xl text-lg lg:text-xl leading-relaxed text-ink/70">
                Offset for volume, digital for short runs, and a finishing floor for everything after.
                One press, one point of contact, start to dispatch.
              </p>
            </Reveal>
          </div>
          <ColorBar className="mt-10" />
        </section>

        {/* Service sheets */}
        <section className="pb-24 lg:pb-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.num} delay={(i % 3) * 0.07} y={20}>
                <article className="group h-full flex flex-col bg-paper border-2 border-ink transition-transform duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-ink)]">
                  <div className={`h-24 ${INK_BG[s.ink]} relative overflow-hidden`}>
                    <div aria-hidden className="absolute inset-0 halftone text-ink/15" />
                    <span className="absolute left-5 bottom-3 font-display text-5xl font-extrabold tracking-tight text-ink/85">
                      {s.num}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col p-6">
                    <h2 className="font-display text-2xl font-bold tracking-tight">{s.title}</h2>
                    <p className="mt-2 text-ink/70 leading-relaxed">{s.desc}</p>
                    <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55 border-t border-dashed border-ink/25">
                      {s.spec}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Stocks + floor */}
        <section className="py-24 lg:py-28 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-20">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                From the press floor.
              </h2>
              <p className="text-paper/60 max-w-sm">Every job on this site was printed, cut and finished here, on Ajwa Road.</p>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {PRESS_FLOOR.map((p, i) => (
                <Reveal key={p.src} delay={(i % 6) * 0.05} y={16} className="group relative aspect-[4/5] overflow-hidden bg-paper/5">
                  <SmartImage src={p.src} alt={p.alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </Reveal>
              ))}
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-2 gap-16">
            <Reveal>
              <Slug className="text-cyan mb-4">We print on</Slug>
              <div className="flex flex-wrap gap-2.5">
                {MATERIALS.map((m) => (
                  <span key={m} className="px-4 py-2 rounded-full border border-paper/30 text-[15px]">{m}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Slug className="text-yellow mb-4">On the press floor</Slug>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                {EQUIPMENT.map((e) => (
                  <li key={e} className="flex items-center gap-3 text-[15px]">
                    <RegMark className="w-3.5 h-3.5 text-paper/50 shrink-0" /> {e}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-cyan">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2rem,4.5vw,3.5rem)]">
              Not sure which one you need?
            </h2>
            <Link
              href="/#quote"
              className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-ink text-paper font-semibold text-lg hover:bg-magenta transition-colors shrink-0"
            >
              Ask the press <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
