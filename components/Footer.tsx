import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import { ColorBar, RegMark } from "@/components/Print";
import { BRAND_LINE, CONTACT, CONTACT_LINK, NAV_LINKS } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-paper">
      <ColorBar />
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <Logo tone="paper" size="lg" />
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60">{BRAND_LINE}</p>
          </div>
          <Link
            href={CONTACT_LINK.href}
            className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-yellow text-ink font-semibold hover:bg-paper transition-colors self-start lg:self-auto"
          >
            Start a project <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-paper/80">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-yellow transition-colors">{l.label}</Link>
          ))}
          <Link href={CONTACT_LINK.href} className="hover:text-yellow transition-colors">{CONTACT_LINK.label}</Link>
        </nav>

        <div className="pt-8 border-t border-paper/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5 text-sm text-paper/60">
          <p>
            <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-yellow transition-colors">
              C-1 Sardar Estate, Ajwa Road, Vadodara
            </a>
            {" · "}
            <a href={`tel:${CONTACT.phone1Tel}`} className="hover:text-yellow transition-colors">{CONTACT.phone1}</a>
            {" · "}
            <a href={`mailto:${CONTACT.email}`} className="hover:text-yellow transition-colors">{CONTACT.email}</a>
          </p>
          <p className="flex flex-wrap gap-5">
            <a href={CONTACT.instagramPress} target="_blank" rel="noopener noreferrer" className="hover:text-yellow transition-colors">@vishal_offset</a>
            <a href={CONTACT.instagramSajavvat} target="_blank" rel="noopener noreferrer" className="hover:text-yellow transition-colors">@sajavvat_india</a>
          </p>
        </div>

        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
          <RegMark className="w-3.5 h-3.5" /> © {year} Vishal Offset · Printed in Vadodara
        </p>
      </div>
    </footer>
  );
}
