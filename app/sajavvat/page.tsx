import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { Slug } from "@/components/Print";
import {
  CONTACT, INK_BG, INK_SHADOW, SAJAVVAT, SAJAVVAT_COLLECTIONS, SAJAVVAT_GALLERY_FALLBACKS, whatsappLink,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Sajavvat — Custom Envelopes, Festive Decor & Hampers",
  description:
    "Sajavvat is the creative wing of Vishal Offset, Vadodara: custom envelopes, destination-wedding stationery, decorative rangoli, Ganpati danglers and Diwali hampers.",
  alternates: { canonical: "/sajavvat" },
};

const catalogueLink = whatsappLink("Hi Sajavvat! Could you share your catalogue?");

export default function SajavvatPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative bg-magenta text-paper pt-32 lg:pt-40 overflow-hidden">
          <div aria-hidden className="absolute -right-24 top-16 w-[460px] h-[460px] rounded-full halftone text-yellow/40" />
          <div aria-hidden className="absolute -left-16 bottom-24 w-[260px] h-[260px] rounded-full bg-yellow mix-blend-multiply opacity-90" />

          <div className="relative max-w-7xl mx-auto px-5 lg:px-10 pb-20 lg:pb-28">
            <Reveal>
              <Slug className="text-yellow mb-6">{SAJAVVAT.tagline} · Vadodara</Slug>
              <h1 className="font-serif italic leading-[0.8] tracking-[-0.02em] text-[clamp(5.5rem,17vw,15rem)]">
                Sajavvat
              </h1>
            </Reveal>
            <div className="mt-10 grid lg:grid-cols-12 gap-10 items-end">
              <Reveal delay={0.15} className="lg:col-span-7">
                <p className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold tracking-tight leading-[1.1]">
                  {SAJAVVAT.promise}
                </p>
                <p className="mt-5 text-lg lg:text-xl text-paper/85 max-w-xl leading-relaxed">{SAJAVVAT.intro}</p>
              </Reveal>
              <Reveal delay={0.25} className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={catalogueLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-14 px-7 rounded-full bg-yellow text-ink font-semibold text-lg hover:bg-paper transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Ask for the catalogue
                </a>
                <a
                  href={CONTACT.instagramSajavvat}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-14 px-7 rounded-full border-2 border-paper/50 font-semibold text-lg hover:border-paper transition-colors"
                >
                  {SAJAVVAT.handle} <ArrowUpRight className="w-4 h-4" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Seasons ticker */}
          <div className="relative bg-yellow text-ink py-4 overflow-hidden">
            <div className="flex whitespace-nowrap anim-marquee w-max">
              {[...SAJAVVAT.seasons, ...SAJAVVAT.seasons, ...SAJAVVAT.seasons, ...SAJAVVAT.seasons].map((s, i) => (
                <span key={i} className="font-display text-xl font-bold px-6">
                  {s} <span className="text-magenta ml-6">✦</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Collections */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="mb-16 lg:mb-24 max-w-3xl">
              <Slug className="text-magenta mb-4">Three collections</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.4rem,5.5vw,4.5rem)]">
                Printed on our own press, so every detail is yours to choose.
              </h2>
            </Reveal>

            <div className="space-y-24 lg:space-y-32">
              {SAJAVVAT_COLLECTIONS.map((c, i) => {
                const flip = i % 2 === 1;
                return (
                  <div key={c.id} className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <Reveal y={36} className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                      <div className={`aspect-[5/4] overflow-hidden bg-paper-2 ${INK_SHADOW[c.ink]} ${flip ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"}`}>
                        <SmartImage src={c.image} fallback={c.fallback} alt={c.title} className="w-full h-full object-cover" />
                      </div>
                    </Reveal>
                    <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                      <span className={`inline-grid place-items-center w-12 h-12 rounded-full ${INK_BG[c.ink]} font-display font-extrabold ${c.ink === "magenta" ? "text-paper" : "text-ink"}`}>
                        0{i + 1}
                      </span>
                      <h3 className="mt-6 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1]">
                        {c.title}
                      </h3>
                      <p className="mt-5 text-lg leading-relaxed text-ink/70">{c.blurb}</p>
                      <ul className="mt-7 flex flex-wrap gap-2">
                        {c.items.map((it) => (
                          <li key={it} className="px-3.5 py-1.5 rounded-full bg-paper-2 text-[15px]">{it}</li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery — drop real photos at /public/sajavvat/gallery-1.jpg … gallery-6.jpg */}
        <section className="py-24 lg:py-28 bg-paper-2">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                Fresh off the table.
              </h2>
              <a href={CONTACT.instagramSajavvat} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-magenta transition-colors">
                More on Instagram <ArrowUpRight className="w-4 h-4" />
              </a>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SAJAVVAT_GALLERY_FALLBACKS.map((fb, i) => (
                <Reveal key={fb} delay={(i % 3) * 0.06} y={16} className="group relative aspect-square overflow-hidden bg-paper">
                  <SmartImage
                    src={`/sajavvat/gallery-${i + 1}.jpg`}
                    fallback={fb}
                    alt={`Sajavvat piece ${i + 1}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk / corporate CTA */}
        <section className="py-20 lg:py-24 bg-ink text-paper">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-8">
              <Slug className="text-yellow mb-4">Gifting a team? A whole guest list?</Slug>
              <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
                Tell us the occasion, the count and the date. We&rsquo;ll handle the rest.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={catalogueLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 h-14 px-7 rounded-full bg-yellow text-ink font-semibold text-lg hover:bg-paper transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp Sajavvat
              </a>
              <Link
                href="/#quote"
                className="inline-flex justify-center items-center gap-2 h-14 px-7 rounded-full border-2 border-paper/40 font-semibold text-lg hover:border-paper transition-colors"
              >
                Send a job ticket <ArrowRight className="w-5 h-5" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
