"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CATERING_PACKAGES,
  EVENT_OPTIONS,
  MENU_ITEMS,
  ORDER_MENU_SELECT_ORDER,
  WA_NUMBER,
  formatRupiah,
  getOrderCatalogItem,
} from "@/constants";
import type { CatalogItemId } from "@/types";

interface OrderDrawerProps {
  isOpen: boolean;
  selectedKey: CatalogItemId;
  qtyValue: string;
  onSelectKeyChange: (nextKey: CatalogItemId) => void;
  onQtyChange: (nextQty: string) => void;
  onClose: () => void;
  onCopy: (text: string, successMessage: string) => void;
}

export default function OrderDrawer({
  isOpen,
  selectedKey,
  qtyValue,
  onSelectKeyChange,
  onQtyChange,
  onClose,
  onCopy,
}: OrderDrawerProps) {
  const [eventType, setEventType] = useState<string>(EVENT_OPTIONS[0].value);
  const [eventDate, setEventDate] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  const orderedMenuOptions = useMemo(() => {
    return ORDER_MENU_SELECT_ORDER.map((id) =>
      MENU_ITEMS.find((item) => item.id === id)
    ).filter((item): item is (typeof MENU_ITEMS)[number] => Boolean(item));
  }, []);

  const currentItem = useMemo(
    () => getOrderCatalogItem(selectedKey),
    [selectedKey]
  );

  const parsedQty = Number.parseInt(qtyValue, 10);
  const effectiveQty =
    Number.isNaN(parsedQty) || parsedQty < 1 ? 1 : Math.min(parsedQty, 2000);

  const estimateLabel =
    currentItem.min !== null && currentItem.max !== null
      ? `${formatRupiah(effectiveQty * currentItem.min)} – ${formatRupiah(
          effectiveQty * currentItem.max
        )}`
      : "Konsultasi harga via WhatsApp";

  const trimmedNotes = notes.trim();
  const whatsappMessage = useMemo(() => {
    const dateLine = eventDate ? `\n• Tanggal: ${eventDate}` : "";
    const noteLine = trimmedNotes ? `\n• Catatan: ${trimmedNotes}` : "";

    return (
      `Halo Nabila Katering, saya ingin menanyakan ketersediaan pesanan:\n` +
      `• Pilihan: ${currentItem.name}\n` +
      `• Jumlah: ${effectiveQty} ${currentItem.unit}\n` +
      `• Acara: ${eventType}` +
      dateLine +
      noteLine +
      `\n\nMohon info rincian menu dan ketersediaannya ya, Bu. Terima kasih!`
    );
  }, [
    currentItem.name,
    currentItem.unit,
    effectiveQty,
    eventType,
    eventDate,
    trimmedNotes,
  ]);

  const whatsappHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleDecrement = () => {
    const current = Number.parseInt(qtyValue, 10) || 1;
    onQtyChange(String(Math.max(1, current - 5)));
  };

  const handleIncrement = () => {
    const current = Number.parseInt(qtyValue, 10) || 0;
    onQtyChange(String(Math.min(2000, current + 5)));
  };

  if (!isOpen) return null;

  return (
    <div
      id="orderDrawerBackdrop"
      className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawerTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="bg-cream text-ink w-full max-w-md h-full overflow-y-auto p-6 sm:p-7 flex flex-col justify-between gap-6 border-l border-hairline shadow-2xl">
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-maroon font-semibold">
                Nabila Katering · Lakbok
              </p>
              <h2
                id="drawerTitle"
                className="font-serif text-2xl font-semibold mt-0.5"
              >
                Susun Pesanan WhatsApp
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup laci pesanan"
              className="w-8 h-8 rounded-md border border-hairline hover:bg-linen flex items-center justify-center cursor-pointer transition-colors"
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

          <div className="space-y-4">
            <div>
              <label
                htmlFor="drawerItemSelect"
                className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1.5"
              >
                Pilihan Paket / Menu
              </label>
              <select
                id="drawerItemSelect"
                value={selectedKey}
                onChange={(event) =>
                  onSelectKeyChange(event.target.value as CatalogItemId)
                }
                className="w-full rounded-md border border-hairline bg-white px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none focus:border-maroon"
              >
                <optgroup label="Paket Katering">
                  {CATERING_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.selectLabel}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Menu Favorit">
                  {orderedMenuOptions.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.selectLabel}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="drawerQty"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Jumlah (<span>{currentItem.unit}</span>)
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleDecrement}
                    aria-label="Kurangi 5"
                    className="w-9 h-10 shrink-0 rounded-md border border-hairline bg-white hover:bg-linen font-bold cursor-pointer transition-colors"
                  >
                    −
                  </button>
                  <input
                    id="drawerQty"
                    type="number"
                    min={1}
                    max={2000}
                    value={qtyValue}
                    onChange={(event) => onQtyChange(event.target.value)}
                    className="w-full h-10 text-center tabular-nums rounded-md border border-hairline bg-white text-sm font-semibold text-ink focus:outline-none focus:border-maroon"
                  />
                  <button
                    type="button"
                    onClick={handleIncrement}
                    aria-label="Tambah 5"
                    className="w-9 h-10 shrink-0 rounded-md border border-hairline bg-white hover:bg-linen font-bold cursor-pointer transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="drawerEvent"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Jenis Acara
                </label>
                <select
                  id="drawerEvent"
                  value={eventType}
                  onChange={(event) => setEventType(event.target.value)}
                  className="w-full h-10 rounded-md border border-hairline bg-white px-2.5 text-sm text-ink focus:outline-none focus:border-maroon"
                >
                  {EVENT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="drawerDate"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Tanggal (Opsional)
                </label>
                <input
                  id="drawerDate"
                  type="date"
                  value={eventDate}
                  onChange={(event) => setEventDate(event.target.value)}
                  className="w-full h-10 rounded-md border border-hairline bg-white px-2.5 text-xs text-ink focus:outline-none focus:border-maroon"
                />
              </div>

              <div>
                <label
                  htmlFor="drawerNotes"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-muted mb-1.5"
                >
                  Catatan Lauk
                </label>
                <input
                  id="drawerNotes"
                  type="text"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Contoh: sambal dipisah"
                  className="w-full h-10 rounded-md border border-hairline bg-white px-3 text-xs text-ink placeholder:text-muted/80 focus:outline-none focus:border-maroon"
                />
              </div>
            </div>

            <div className="bg-ink text-cream rounded-lg p-4 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.16em] text-hairline/80">
                Perkiraan Anggaran
              </p>
              <p className="font-serif text-2xl font-semibold tabular-nums">
                {estimateLabel}
              </p>
              <p className="text-xs text-cream/85 whitespace-pre-line pt-2.5 border-t border-white/15 leading-relaxed">
                {whatsappMessage}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-2.5 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#25D366] hover:bg-[#1FB858] text-[#112617] font-bold text-sm text-center py-3 rounded-md transition-colors"
          >
            Kirim ke WhatsApp
          </a>
          <button
            type="button"
            onClick={() =>
              onCopy(whatsappMessage, "Pesan WhatsApp berhasil disalin!")
            }
            className="border border-ink/25 hover:bg-linen text-sm font-semibold px-4 py-3 rounded-md cursor-pointer transition-colors"
          >
            Salin
          </button>
        </div>
      </div>
    </div>
  );
}
