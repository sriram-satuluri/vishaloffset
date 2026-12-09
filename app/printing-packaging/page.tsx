import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { EnquireBand, FaqList, PageHero, ProjectTile } from "@/components/Story";
import { RegMark, Slug } from "@/components/Print";
import {
  BRAND_LINE, EQUIPMENT, MATERIALS, PRINTING_APPLICATIONS, PRINTING_CAPABILITY, PRINTING_FAQ, PROJECTS,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Printing & Packaging — Offset, Digital, Labels, Pharma Inserts",
  description:
    "Offset and digital printing, labels and stickers, pharma inserts, brochures and catalogues, cartons and premium packaging — printed and finished in Vadodara since 1983.",
  alternates: { canonical: "/printing-packaging" },
};

const h2 = "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]";

export default function PrintingPackagingPage() {
  const work = PROJECTS.filter((p) => p.vertical === "printing");

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={`Printing & packaging · ${BRAND_LINE}`}
          title={"The print a\nbusiness runs on."}
          lede="Labels, inserts, collateral and boxes — offset for volume, digital for short runs, and every finish under the same roof."
        />

        {/* Applications */}
        <section className="py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-12">
              <Slug className="text-cyan mb-4">What we print</Slug>
              <h2 className={h2}>Chosen by application, not by catalogue.</h2>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-ink">
              {PRINTING_APPLICATIONS.map((a, i) => (
                <Reveal key={a.title} delay={(i % 3) * 0.06} y={14} className="border-r-2 border-b-2 border-ink p-7 bg-paper">
                  <span className="font-mono text-xs tracking-[0.18em] text-ink/50">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight leading-snug">{a.title}</h3>
                  <p className="mt-2 text-ink/70 leading-relaxed">{a.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section className="py-24 lg:py-28 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-12">
              <Slug className="text-cyan mb-4">Off the press</Slug>
              <h2 className={h2}>Recent printing & packaging.</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
              {work.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 0.06} y={16}>
                  <ProjectTile p={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Capability — machinery only where it proves something */}
        <section className="py-24 lg:py-28 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-12 max-w-3xl">
              <Slug className="text-cyan mb-4">The capability</Slug>
              <h2 className={h2}>Volume, cut and finished in-house.</h2>
            </Reveal>
            <div className="grid sm:grid-cols-3 gap-4">
              {PRINTING_CAPABILITY.map((c, i) => (
                <Reveal key={c.src} delay={i * 0.08} y={16}>
                  <figure>
                    <div className="aspect-[4/5] overflow-hidden bg-paper/5">
                      <SmartImage src={c.src} alt={c.alt} className="w-full h-full object-cover" />
                    </div>
                    <figcaption className="mt-3 font-display font-bold">{c.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="mt-16 grid lg:grid-cols-2 gap-12">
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
          </div>
        </section>

        {/* Useful questions */}
        <section className="py-24 lg:py-28">
          <div className="max-w-4xl mx-auto px-5 lg:px-10">
            <Reveal>
              <Slug className="text-cyan mb-6">Good to know</Slug>
              <FaqList items={PRINTING_FAQ} />
            </Reveal>
          </div>
        </section>

        <EnquireBand heading="Have a print run or packaging brief?" ink="yellow" />
      </main>
      <Footer />
    </>
  );
}
