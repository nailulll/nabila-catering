export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="text-center space-y-4">
        <div
          className="inline-block h-10 w-10 animate-spin rounded-full border-3 border-solid border-maroon border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
          role="status"
          aria-label="Memuat halaman"
        >
          <span className="sr-only">Memuat...</span>
        </div>
        <p className="text-sm text-muted">Memuat halaman...</p>
      </div>
    </div>
  );
}
