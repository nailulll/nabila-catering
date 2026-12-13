import { CopyTextButton, OrderDrawerButton } from "@/components/order-actions";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  BUSINESS_TEL_HREF,
  GOOGLE_MAPS_URL,
  WHATSAPP_INQUIRY_URL,
} from "@/constants";

export default function ContactUs() {
  return (
    <section
      id="lokasi"
      className="scroll-mt-16 bg-linen/70 border-t border-hairline py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-leaf">
              04 / Dapur &amp; Pemesanan
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              Lokasi Dapur &amp; Pemesanan Catering Lakbok
            </h2>
            <p className="text-sm sm:text-base text-muted max-w-xl leading-relaxed">
              Punya tanggal acara di Kecamatan Lakbok, Ciamis atau masih ingin
              tanya-tanya menu? Langsung hubungi kami lewat WhatsApp — tidak
              harus langsung pesan, konsultasi menu dan anggaran gratis.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <OrderDrawerButton
                itemId="paket-acara"
                className="bg-maroon hover:bg-maroon-dark text-cream text-sm font-semibold px-6 py-3 rounded-md cursor-pointer transition-colors"
              >
                Susun Pesanan WhatsApp
              </OrderDrawerButton>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink/25 hover:border-maroon hover:text-maroon text-ink text-sm font-semibold px-6 py-3 rounded-md transition-colors bg-cream"
              >
                Buka Lokasi di Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-hairline rounded-lg p-6 sm:p-7 space-y-5">
            <div className="pb-4 border-b border-hairline">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted font-semibold">
                Lokasi Dapur &amp; Pengambilan
              </p>
              <p className="text-sm font-medium text-ink mt-1.5 leading-relaxed">
                {BUSINESS_ADDRESS}
              </p>
              <p className="text-xs text-muted mt-1.5 leading-relaxed">
                Pesanan bisa diambil langsung di dapur (direkomendasikan) —
                detail patokan lokasi kami kirim lewat WhatsApp.
              </p>
              <CopyTextButton
                text={BUSINESS_ADDRESS}
                successMessage="Alamat dapur tersalin!"
                className="mt-2.5 text-xs font-semibold text-maroon hover:underline cursor-pointer"
              >
                Salin alamat
              </CopyTextButton>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted font-semibold">
                WhatsApp &amp; Telepon
              </p>
              <p className="font-serif text-xl font-semibold text-ink mt-1">
                <a
                  href={BUSINESS_TEL_HREF}
                  className="hover:text-maroon transition-colors"
                >
                  {BUSINESS_PHONE}
                </a>
              </p>
              <div className="flex items-center gap-4 mt-2.5">
                <CopyTextButton
                  text={BUSINESS_PHONE}
                  successMessage="Nomor WhatsApp tersalin!"
                  className="text-xs font-semibold text-maroon hover:underline cursor-pointer"
                >
                  Salin nomor
                </CopyTextButton>
                <a
                  href={WHATSAPP_INQUIRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-leaf hover:underline"
                >
                  Chat langsung →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
