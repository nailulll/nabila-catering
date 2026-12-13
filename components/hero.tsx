import Image from "next/image";
import { OrderDrawerButton } from "@/components/order-actions";
import { HERO_IMAGE, HERO_METADATA } from "@/constants";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="scroll-mt-16 max-w-6xl mx-auto px-4 sm:px-8 pt-10 pb-12 sm:pt-16 sm:pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="w-5 h-[1.5px] bg-leaf" aria-hidden="true" />
            <span>Dapur Rumahan · Desa Baregbeg, Lakbok</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-semibold text-ink leading-[1.1] tracking-tight">
            Katering Masakan Rumahan Lakbok,{" "}
            <span className="italic font-normal text-maroon">Hangat</span> untuk
            Setiap Acara Keluarga.
          </h1>

          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-lg">
            Dimasak harian dari bahan segar pilihan dan bumbu rumahan yang
            meresap. Melayani pesanan catering nasi box, nasi tumpeng, syukuran,
            tradisi kepungan, arisan, hingga makan siang khusus wilayah
            Kecamatan Lakbok, Ciamis.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <OrderDrawerButton
              itemId="paket-acara"
              className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-cream text-sm font-semibold px-6 py-3 rounded-md cursor-pointer transition-colors"
            >
              <span>Susun Pesanan WA</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </OrderDrawerButton>
            <a
              href="#paket"
              className="inline-flex items-center gap-2 border border-ink/25 hover:border-maroon hover:text-maroon text-ink text-sm font-semibold px-6 py-3 rounded-md transition-colors"
            >
              <span>Lihat Daftar Paket</span>
            </a>
          </div>
        </div>

        {/* Right Taped Photo Print */}
        <div className="lg:col-span-6">
          <div className="photo-print">
            <div className="tape tape-top" aria-hidden="true" />
            <div className="overflow-hidden rounded-[4px] bg-linen">
              <Image
                src={HERO_IMAGE}
                alt="Hidangan Nasi Kuning Tumpeng dan Ayam Bakar Nabila Katering Lakbok, Ciamis"
                width={1000}
                height={750}
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="pt-3 px-1 flex items-baseline justify-between gap-4">
              <span className="font-hand text-xl text-ink">
                Tumpeng &amp; Ayam Bakar andalan dapur ibu
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted shrink-0">
                Baregbeg, Lakbok
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Hairline Metadata Strip */}
      <div className="mt-14 pt-6 border-t border-b border-hairline py-5 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
        {HERO_METADATA.map((meta) => (
          <div key={meta.label}>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
              {meta.label}
            </p>
            <p className="font-semibold text-ink mt-1">{meta.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
