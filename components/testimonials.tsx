import { CUSTOMER_REVIEWS, GOOGLE_MAPS_URL } from "@/constants";

export default function Testimonials() {
  return (
    <section
      id="ulasan"
      className="scroll-mt-16 max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-20"
    >
      <div className="pb-6 border-b border-ink mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-maroon mb-1.5">
            03 / Cerita Pelanggan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Ulasan Pelanggan Katering di Lakbok
          </h2>
        </div>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted hover:text-maroon underline underline-offset-4 transition-colors"
        >
          Rating 5.0 ★ di Google Maps →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-hairline">
        {CUSTOMER_REVIEWS.map((review, index) => (
          <blockquote
            key={review.name}
            className={`space-y-4 ${index > 0 ? "md:pl-8" : ""}`}
          >
            <p className="text-sm sm:text-base text-ink leading-relaxed">
              {review.quote}
            </p>
            <footer className="pt-1">
              <p className="font-serif text-base font-semibold text-ink">
                {review.name}
              </p>
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                {review.location}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
