"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { CONTACT_LINK, NAV_LINKS } from "@/lib/data";

function SinceBadge() {
  return (
    <span className="hidden sm:inline-flex items-center h-6 px-2.5 rounded-full bg-cyan/15 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70">
      Since 1983
    </span>
  );
}

function StudioBadge() {
  return (
    <span className="inline-flex items-center h-5 px-2 rounded-full bg-magenta/12 font-mono text-[9px] uppercase tracking-[0.12em] text-magenta">
      Creative Studio
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer when resizing up to desktop (links close it on click)
  useEffect(() => {
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const desktopLinks = NAV_LINKS.filter((l) => l.href !== "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md border-b transition-colors duration-300 ${
          scrolled ? "border-ink/10" : "border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-6">
          <Link href="/" aria-label="Vishal Offset — home" className="flex items-center gap-3 shrink-0">
            <Logo />
            <SinceBadge />
          </Link>

          <div className="hidden xl:flex items-center gap-7">
            {desktopLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative flex items-center gap-2 text-[14px] font-medium text-ink/80 hover:text-ink transition-colors whitespace-nowrap"
              >
                {l.label}
                {l.badge && <StudioBadge />}
                {isActive(l.href) && (
                  <motion.span layoutId="nav-ink" className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-magenta" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={CONTACT_LINK.href}
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-ink text-paper text-sm font-semibold hover:bg-magenta transition-colors"
            >
              {CONTACT_LINK.label} <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden w-10 h-10 grid place-items-center rounded-full border border-ink/15"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 lg:top-[72px] z-40 xl:hidden bg-paper border-b border-ink/10 shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-5 lg:px-10 py-5 flex flex-col">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-3.5 border-b border-ink/10 text-lg ${
                    isActive(l.href) ? "font-bold" : "font-medium text-ink/80"
                  }`}
                >
                  {l.label}
                  {l.badge && <StudioBadge />}
                </Link>
              ))}
              <Link
                href={CONTACT_LINK.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 text-lg font-medium text-ink/80"
              >
                {CONTACT_LINK.label} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
