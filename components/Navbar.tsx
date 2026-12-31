"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { business, whatsappLink } from "@/lib/business";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Daily Car Wash", href: "#daily-wash" },
  { label: "On-Demand", href: "#on-demand" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage" },
];

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 36;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    () => false
  );

  const bookingUrl = whatsappLink(
    "Hello CARWASH2HYD, I would like to enquire about your car wash services."
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const solidHeader = scrolled || menuOpen;

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? "border-b border-white/10 bg-ink/95 backdrop-blur-md"
          : "border-b border-white/10 bg-gradient-to-b from-black/60 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-10"
      >
        <Link
          href="#home"
          aria-label={`${business.name} home`}
          className="group flex flex-col leading-none text-white"
        >
          <span className="text-[16px] font-semibold tracking-[0.2em] sm:text-[17px]">
            CARWASH<span className="text-champagne-bright">2HYD</span>
          </span>
          <span className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.28em] text-white/60 transition-colors group-hover:text-champagne-bright">
            {business.tagline}
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-champagne-bright"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-10 items-center border border-champagne-bright px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne-bright transition-colors hover:bg-champagne-bright hover:text-ink"
          >
            Book via WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex min-h-10 items-center border border-white/25 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-champagne-bright hover:text-champagne-bright lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-7 pt-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-3.5 text-[12px] font-medium uppercase tracking-[0.16em] text-white/85 transition-colors hover:text-champagne-bright"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-12 items-center justify-center border border-white/25 px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:border-champagne-bright"
              >
                Enquiry form
              </Link>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-12 items-center justify-center bg-champagne-bright px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
              >
                Book via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
