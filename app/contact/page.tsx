import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import JobTicket from "@/components/JobTicket";
import { PageHero } from "@/components/Story";
import { Slug } from "@/components/Print";
import { BRAND_LINE, CONTACT, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Start a Project",
  description: "Send Vishal Offset your print, large-format or gifting brief, or visit the press at Sardar Estate, Ajwa Road, Vadodara.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={`Contact · ${BRAND_LINE}`}
          title={"Tell us what\nyou need made."}
          lede="Fill in the job ticket and it lands in our WhatsApp, already written. We'll come back with a price and the next steps."
        />

        <section className="py-24 lg:py-28 bg-yellow">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid lg:grid-cols-12 gap-14 items-start">
            <Reveal className="lg:col-span-7 lg:order-2">
              <JobTicket />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:order-1 space-y-8">
              <div>
                <Slug className="text-ink/60 mb-2">Prefer to talk?</Slug>
                <a href={`tel:${CONTACT.phone1Tel}`} className="block font-display text-3xl font-extrabold tracking-tight hover:underline underline-offset-4">
                  {CONTACT.phone1}
                </a>
                <a href={`tel:${CONTACT.phone2Tel}`} className="block mt-1 text-lg hover:underline underline-offset-4">{CONTACT.phone2}</a>
                <a href={whatsappLink("Hi Vishal Offset!")} target="_blank" rel="noopener noreferrer" className="block mt-1 text-lg hover:underline underline-offset-4">
                  WhatsApp
                </a>
                <a href={`mailto:${CONTACT.email}`} className="block mt-1 text-lg break-all hover:underline underline-offset-4">{CONTACT.email}</a>
              </div>
              <div>
                <Slug className="text-ink/60 mb-2">Visit the press</Slug>
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="block text-lg leading-snug hover:underline underline-offset-4">
                  {CONTACT.address1}
                  <br />
                  {CONTACT.address2}
                </a>
                <p className="mt-2 text-ink/70">{CONTACT.hours} · Closed Sundays</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative aspect-[16/7] min-h-[320px] w-full overflow-hidden bg-paper-2">
          <iframe
            title="Map — Vishal Offset, Ajwa Road, Vadodara"
            src="https://www.openstreetmap.org/export/embed.html?bbox=73.1850%2C22.3050%2C73.2350%2C22.3450&layer=mapnik&marker=22.3220%2C73.2090"
            className="absolute inset-0 w-full h-full border-0 grayscale contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
