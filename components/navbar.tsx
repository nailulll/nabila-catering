"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/constants";
import { useOrder } from "@/components/order-provider";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openOrderDrawer } = useOrder();

  return (
    <>
      {/* Service Area Bar */}
      <div className="bg-maroon text-cream text-xs py-2 px-4 text-center tracking-wide border-b border-gold/30">
        <span>
          Melayani pesanan khusus area Kecamatan Lakbok &amp; Kabupaten Ciamis,
          Jawa Barat
        </span>
      </div>

      {/* Clean Editorial Header */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#beranda" className="flex items-baseline gap-2.5">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-ink">
              Nabila Katering
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] text-muted">
              Lakbok · Ciamis
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.15em] font-medium text-muted"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openOrderDrawer("paket-acara")}
              className="bg-maroon hover:bg-maroon-dark text-cream text-xs sm:text-sm font-semibold px-4 py-2 rounded-md cursor-pointer transition-colors"
            >
              Pesan via WA
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Buka menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileMenu"
              className="md:hidden p-2 rounded-md border border-hairline text-ink hover:bg-linen cursor-pointer transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 7h16M4 12h16M4 17h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobileMenu"
            aria-label="Navigasi seluler"
            className="md:hidden border-t border-hairline bg-cream px-4 py-3 space-y-1.5 text-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-ink hover:bg-linen transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
