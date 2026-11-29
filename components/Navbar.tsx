"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { NAV_LINKS } from "@/lib/data";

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
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isActive = (href: string) => !href.includes("#") && pathname === href;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md border-b transition-colors duration-300 ${
          scrolled ? "border-ink/10" : "border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between">
          <Link href="/" aria-label="Vishal Offset — home">
            <Logo />
          </Link>

          <div className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative text-[15px] font-medium text-ink/80 hover:text-ink transition-colors"
              >
                {l.label}
                {isActive(l.href) && (
                  <motion.span layoutId="nav-ink" className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-magenta" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/#quote"
              className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-ink text-paper text-sm font-semibold hover:bg-magenta transition-colors"
            >
              Get a quote
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-ink/15"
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
            className="fixed inset-x-0 top-16 z-40 lg:hidden bg-paper border-b border-ink/10 shadow-lg"
          >
            <div className="px-5 py-6 flex flex-col">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-display text-2xl font-bold tracking-tight border-b border-ink/10"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/#quote"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex justify-center items-center h-12 rounded-full bg-ink text-paper font-semibold"
              >
                Get a quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
