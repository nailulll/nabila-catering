export default function Footer() {
  return (
    <footer className="bg-ink text-cream/90 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-md">
          <p className="font-serif text-xl font-semibold text-cream">
            Nabila Katering
          </p>
          <p className="text-xs text-hairline/80 leading-relaxed">
            “Makanan enak bukan soal mewah — tapi soal rasa yang bikin hati
            hangat. Itu yang selalu kami hadirkan untuk Anda.”
          </p>
        </div>
        <div className="text-xs text-hairline/70 space-y-1 sm:text-right">
          <p>Desa Baregbeg, Kec. Lakbok, Kab. Ciamis</p>
          <p>© {new Date().getFullYear()} Nabila Katering</p>
        </div>
      </div>
    </footer>
  );
}
