import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  BUSINESS_TEL_HREF,
  NAV_LINKS,
  WHATSAPP_INQUIRY_URL,
} from "@/constants";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/90 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <p className="font-serif text-xl font-semibold text-cream">
              Nabila Katering
            </p>
            <p className="text-xs text-hairline/80 leading-relaxed">
              “Makanan enak bukan soal mewah — tapi soal rasa yang bikin hati
              hangat. Itu yang selalu kami hadirkan untuk Anda.”
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-hairline/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-cream transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream transition-colors"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-hairline/75">
          <p>{BUSINESS_ADDRESS}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:text-right">
            <a
              href={BUSINESS_TEL_HREF}
              className="hover:text-cream transition-colors"
            >
              {BUSINESS_PHONE}
            </a>
            <span>© {new Date().getFullYear()} Nabila Katering</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
