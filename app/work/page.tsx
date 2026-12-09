import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { ClientList, EnquireBand, PageHero, ProjectTile } from "@/components/Story";
import { Slug } from "@/components/Print";
import { BRAND_LINE, INK_TEXT, PROJECTS, VERTICALS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work — Large Format, Packaging & Stationery",
  description:
    "Selected projects by Vishal Offset: large-format branding, displays and signage, labels and premium packaging, and event and wedding stationery by Sajavvat.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={`Our work · ${BRAND_LINE}`}
          title={"Real work.\nReal clients."}
          lede="A selection of jobs from the press floor — brand launches, displays and signage, premium packaging and celebration stationery. Every photo here is our own."
        />

        {VERTICALS.map((v, vi) => {
          const items = PROJECTS.filter((p) => p.vertical === v.id);
          return (
            <section key={v.id} className={`py-20 lg:py-24 ${vi % 2 === 1 ? "bg-paper-2" : ""}`}>
              <div className="max-w-7xl mx-auto px-5 lg:px-10">
                <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div>
                    <Slug className={`mb-3 ${INK_TEXT[v.ink]}`}>{v.number} · {items.length} projects</Slug>
                    <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2rem,4.5vw,3.5rem)]">
                      {v.title}
                    </h2>
                  </div>
                  <Link href={v.href} className="inline-flex items-center gap-2 font-semibold hover:text-magenta transition-colors shrink-0">
                    About this work <ArrowRight className="w-4 h-4" />
                  </Link>
                </Reveal>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
                  {items.map((p, i) => (
                    <Reveal key={p.title} delay={(i % 4) * 0.05} y={16}>
                      <ProjectTile p={p} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        <section className="pb-24 lg:pb-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal>
              <ClientList heading="Our clients" />
            </Reveal>
          </div>
        </section>

        <EnquireBand heading="Want your project on this page?" />
      </main>
      <Footer />
    </>
  );
}
