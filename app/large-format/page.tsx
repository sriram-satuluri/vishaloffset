import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { EnquireBand, FaqList, PageHero, ProjectTile } from "@/components/Story";
import { RegMark, Slug } from "@/components/Print";
import { BRAND_LINE, LARGE_FORMAT_APPLICATIONS, LARGE_FORMAT_CAPABILITY, LARGE_FORMAT_FAQ, PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Large Format & Signage — Backdrops, Branding, Displays",
  description:
    "Event and stage backdrops, mall and retail branding, exhibition stalls, hoardings, flex and backlit, indoor and outdoor signage, and window, wall and floor graphics — printed in Vadodara on eco-solvent wide-format.",
  alternates: { canonical: "/large-format" },
};

const h2 = "font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]";

export default function LargeFormatPage() {
  const work = PROJECTS.filter((p) => p.vertical === "large-format");
  const cap = LARGE_FORMAT_CAPABILITY;

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={`Large format & signage · ${BRAND_LINE}`}
          title={"Any space.\nAny setup.\nHard to miss."}
          lede="Event backdrops, store launches, exhibition stalls, hoardings and signage — whatever the backdrop or landscape, we print it big, finish it in-house and make it stand out."
        />

        {/* Applications */}
        <section className="py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-12">
              <Slug className="text-magenta mb-4">What we make</Slug>
              <h2 className={h2}>From the stage backdrop to the floor sticker.</h2>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-ink">
              {LARGE_FORMAT_APPLICATIONS.map((a, i) => (
                <Reveal key={a.title} delay={(i % 3) * 0.06} y={14} className="border-r-2 border-b-2 border-ink p-7 bg-paper">
                  <span className="font-mono text-xs tracking-[0.18em] text-ink/50">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight leading-snug">{a.title}</h3>
                  <p className="mt-2 text-ink/70 leading-relaxed">{a.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Installations */}
        <section className="py-24 lg:py-28 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-12">
              <Slug className="text-magenta mb-4">Installed</Slug>
              <h2 className={h2}>Recent large-format work.</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
              {work.map((p, i) => (
                <Reveal key={p.title} delay={(i % 4) * 0.05} y={16}>
                  <ProjectTile p={p} dark />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Capability — machinery only where it proves something */}
        <section className="py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-square overflow-hidden shadow-[12px_12px_0_0_var(--color-magenta)]">
                <SmartImage src={cap.photo.src} alt={cap.photo.alt} className="w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <Slug className="text-magenta mb-4">The capability</Slug>
              <h2 className={h2}>{cap.title}</h2>
              <ul className="mt-8 space-y-3 text-lg">
                {cap.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <RegMark className="w-4 h-4 text-magenta shrink-0" /> {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Useful questions */}
        <section className="pb-24 lg:pb-28">
          <div className="max-w-4xl mx-auto px-5 lg:px-10">
            <Reveal>
              <Slug className="text-magenta mb-6">Good to know</Slug>
              <FaqList items={LARGE_FORMAT_FAQ} />
            </Reveal>
          </div>
        </section>

        <EnquireBand heading="Have a space that needs to stand out?" />
      </main>
      <Footer />
    </>
  );
}
