"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { MenuCatalogItem } from "@/types";

interface MenuModalProps {
  item: MenuCatalogItem | null;
  onClose: () => void;
  onOrder: (item: MenuCatalogItem) => void;
}

export default function MenuModal({ item, onClose, onOrder }: MenuModalProps) {
  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      id="menuModal"
      className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="bg-cream border border-hairline rounded-lg max-w-lg w-full overflow-hidden shadow-xl">
        <div className="relative p-3 pb-0">
          <div className="relative w-full h-56 overflow-hidden rounded-md bg-linen">
            <Image
              src={item.image}
              alt={item.imageAlt}
              width={1000}
              height={750}
              sizes="(max-width: 640px) 100vw, 512px"
              className="w-full h-56 object-cover rounded-md"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail menu"
            className="absolute top-5 right-5 w-8 h-8 rounded-md bg-cream/95 text-ink hover:bg-white flex items-center justify-center shadow cursor-pointer transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4 border-b border-hairline pb-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-leaf font-semibold">
                {item.categoryLabel}
              </p>
              <h3
                id="modalTitle"
                className="font-serif text-2xl font-semibold text-ink mt-0.5"
              >
                {item.name}
              </h3>
            </div>
            <span className="font-serif text-lg font-semibold text-maroon shrink-0">
              {item.priceLabel}
            </span>
          </div>

          <p className="text-sm text-muted leading-relaxed">{item.fullDesc}</p>

          <p className="text-xs text-ink bg-linen border border-hairline rounded-md p-3">
            <span className="font-semibold">Cocok untuk:</span>{" "}
            <span className="text-muted">{item.bestFor}</span>
          </p>

          <button
            type="button"
            onClick={() => onOrder(item)}
            className="w-full bg-maroon hover:bg-maroon-dark text-cream text-sm font-semibold py-3 px-5 rounded-md cursor-pointer transition-colors"
          >
            Susun Pesanan Menu Ini via WA
          </button>
        </div>
      </div>
    </div>
  );
}
