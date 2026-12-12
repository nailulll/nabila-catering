"use client";

import { CATERING_PACKAGES } from "@/constants";
import { useOrder } from "@/components/order-provider";

export default function Pricing() {
  const { openOrderDrawer } = useOrder();

  return (
    <section
      id="paket"
      className="scroll-mt-16 bg-linen/60 border-y border-hairline py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-leaf mb-1.5">
              02 / Daftar Paket &amp; Harga
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              Harga Jujur, Bisa Disesuaikan Acara
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted max-w-sm">
            Pilih paket di bawah untuk langsung menghitung perkiraan anggaran
            dan menyiapkan pesan WhatsApp.
          </p>
        </div>

        {/* Hairline Table Layout */}
        <div className="border-t-2 border-ink divide-y divide-hairline bg-cream/60 rounded-lg px-4 sm:px-6">
          {CATERING_PACKAGES.map((pkg) => {
            const isFeatured = pkg.variant === "featured";
            const isLeaf = pkg.variant === "leaf";

            const rowClass = isFeatured
              ? "py-7 -mx-4 sm:-mx-6 px-4 sm:px-6 bg-white border-l-4 border-maroon grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              : "py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center";

            const codeClass = isFeatured
              ? "text-[11px] uppercase tracking-[0.16em] text-maroon font-semibold"
              : isLeaf
              ? "text-[11px] uppercase tracking-[0.16em] text-leaf font-semibold"
              : "text-[11px] uppercase tracking-[0.16em] text-muted";

            const priceClass = isLeaf
              ? "font-serif text-lg font-semibold text-leaf"
              : "font-serif text-lg font-semibold text-maroon";

            const ctaClass = isFeatured
              ? "inline-flex items-center justify-center bg-maroon hover:bg-maroon-dark text-cream text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer transition-colors w-full md:w-auto"
              : isLeaf
              ? "inline-flex items-center justify-center border border-leaf text-leaf hover:bg-leaf hover:text-cream text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer transition-colors w-full md:w-auto"
              : "inline-flex items-center justify-center border border-ink/30 hover:border-maroon hover:text-maroon text-ink text-xs font-semibold px-4 py-2.5 rounded-md cursor-pointer transition-colors w-full md:w-auto";

            return (
              <div key={pkg.id} className={rowClass}>
                <div className="md:col-span-3">
                  {pkg.badge ? (
                    <div className="flex items-center gap-2">
                      <span className={codeClass}>{pkg.code}</span>
                      <span className="text-[10px] uppercase tracking-wider bg-gold/25 text-maroon font-semibold px-2 py-0.5 rounded">
                        {pkg.badge}
                      </span>
                    </div>
                  ) : (
                    <span className={codeClass}>{pkg.code}</span>
                  )}
                  <h3
                    className={`font-serif text-2xl font-semibold text-ink ${
                      pkg.badge ? "mt-1" : "mt-0.5"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-muted mt-0.5">{pkg.occasions}</p>
                </div>

                <div className="md:col-span-4 text-xs sm:text-sm text-muted leading-relaxed">
                  <p className="text-ink font-medium mb-1">{pkg.headline}</p>
                  <p>{pkg.includes}</p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <p className={`${priceClass} md:whitespace-nowrap`}>
                    {pkg.priceRange}
                  </p>
                  <p className="text-[11px] text-muted">{pkg.priceSubtext}</p>
                </div>

                <div className="md:col-span-2 md:text-right">
                  <button
                    type="button"
                    onClick={() => openOrderDrawer(pkg.id)}
                    className={ctaClass}
                  >
                    {pkg.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
