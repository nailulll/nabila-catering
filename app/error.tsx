"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="text-center space-y-5 max-w-md">
        <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-maroon">
          Kendala Halaman
        </p>
        <h1 className="font-serif text-4xl font-semibold text-ink">
          Terjadi Kesalahan
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          Maaf, terjadi kesalahan saat memuat halaman. Silakan coba muat ulang
          beberapa saat lagi.
        </p>
        <button
          type="button"
          onClick={reset}
          className="bg-maroon hover:bg-maroon-dark text-cream text-sm font-semibold px-6 py-3 rounded-md cursor-pointer transition-colors"
        >
          Coba Lagi
        </button>
      </div>
    </div>
  );
}
