import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="text-center space-y-5 max-w-md">
        <p className="font-serif text-6xl font-semibold text-maroon">404</p>
        <h1 className="font-serif text-2xl font-semibold text-ink">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Maaf, halaman yang Anda cari tidak ditemukan atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center bg-maroon hover:bg-maroon-dark text-cream text-sm font-semibold px-6 py-3 rounded-md transition-colors"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
