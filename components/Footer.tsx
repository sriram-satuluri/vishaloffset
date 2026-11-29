import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import { ColorBar, RegMark, Slug } from "@/components/Print";
import { CONTACT, NAV_LINKS, whatsappLink } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer id="visit" className="relative bg-ink text-paper overflow-hidden">
        <ColorBar />

        <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-20 pb-10">
          {/* Sign-off */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 border-b border-paper/15">
            <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.92] text-[clamp(3rem,8vw,6.5rem)]">
              Let&rsquo;s print
              <br />
              <span className="text-yellow">something.</span>
            </h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hi Vishal Offset! I'd like a quote for a print job.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-yellow text-ink font-semibold hover:bg-paper transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp us
              </a>
              <a
                href={`tel:${CONTACT.phone1Tel}`}
                className="inline-flex items-center h-12 px-6 rounded-full border border-paper/30 font-semibold hover:border-paper transition-colors"
              >
                {CONTACT.phone1}
              </a>
            </div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-14">
            <div className="md:col-span-4 space-y-3">
              <Slug className="text-paper/50">Visit the press</Slug>
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg leading-snug hover:text-yellow transition-colors"
              >
                {CONTACT.address1}
                <br />
                {CONTACT.address2}
              </a>
              <p className="text-paper/60 text-sm">{CONTACT.hours} · Closed Sundays</p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <Slug className="text-paper/50">Talk to us</Slug>
              <a href={`tel:${CONTACT.phone1Tel}`} className="block hover:text-yellow transition-colors">{CONTACT.phone1}</a>
              <a href={`tel:${CONTACT.phone2Tel}`} className="block hover:text-yellow transition-colors">{CONTACT.phone2}</a>
              <a href={`mailto:${CONTACT.email}`} className="block break-all hover:text-yellow transition-colors">{CONTACT.email}</a>
            </div>

            <div className="md:col-span-2 space-y-3">
              <Slug className="text-paper/50">Pages</Slug>
              {NAV_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className="block hover:text-yellow transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="md:col-span-3 space-y-3">
              <Slug className="text-paper/50">Instagram</Slug>
              <a href={CONTACT.instagramPress} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-yellow transition-colors">
                @vishal_offset <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={CONTACT.instagramSajavvat} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-yellow transition-colors">
                @sajavvat_india <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-sm bg-paper/5">
            <iframe
              title="Map — Vishal Offset, Ajwa Road, Vadodara"
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.1850%2C22.3050%2C73.2350%2C22.3450&layer=mapnik&marker=22.3220%2C73.2090"
              className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Logo tone="paper" />
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">
              <RegMark className="w-3.5 h-3.5" /> © {year} Vishal Offset · Printed in Vadodara since 1998
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={whatsappLink("Hi Vishal Offset! I have a print enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-[4px_4px_0_0_var(--color-ink)] hover:-translate-y-0.5 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </>
  );
}
