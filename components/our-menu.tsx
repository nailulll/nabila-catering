"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MENU_FILTERS, MENU_ITEMS } from "@/constants";
import MenuModal from "@/components/menu-modal";
import { useOrder } from "@/components/order-provider";
import type { MenuCatalogItem, MenuCategory } from "@/types";

export default function OurMenu() {
  const [activeFilter, setActiveFilter] = useState<MenuCategory>("all");
  const [activeModalItem, setActiveModalItem] =
    useState<MenuCatalogItem | null>(null);
  const { openOrderDrawer } = useOrder();

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOrderFromModal = (item: MenuCatalogItem) => {
    setActiveModalItem(null);
    openOrderDrawer(item.id);
  };

  return (
    <section
      id="katalog"
      className="scroll-mt-16 max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-ink mb-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-maroon mb-1.5">
            01 / Katalog Menu Pilihan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
            Menu Katering yang Selalu Habis Duluan
          </h2>
        </div>

        {/* Crisp Medium-Radius Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 shrink-0"
          role="tablist"
          aria-label="Filter kategori menu"
        >
          {MENU_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={
                  isActive
                    ? "px-3.5 py-2 rounded-md text-xs font-semibold bg-ink text-cream cursor-pointer transition-colors"
                    : "px-3.5 py-2 rounded-md text-xs font-medium bg-white text-muted border border-hairline hover:border-ink/40 cursor-pointer transition-colors"
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic 2-Column Editorial Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
        {filteredItems.map((item) => (
          <article key={item.id} className="group">
            <div className="photo-print photo-zoom">
              <div className={`tape ${item.tapeClass}`} aria-hidden="true" />
              <button
                type="button"
                onClick={() => setActiveModalItem(item)}
                aria-label={`Lihat detail ${item.name}`}
                className="block w-full overflow-hidden rounded-[4px] bg-linen cursor-pointer"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1000}
                  height={750}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full aspect-[4/3] object-cover"
                />
              </button>
              <div className="pt-2.5 px-1 flex items-center justify-between gap-2">
                <span className="font-hand text-lg text-muted">{item.note}</span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-leaf font-semibold shrink-0">
                  {item.categoryLabel}
                </span>
              </div>
            </div>

            <div className="pt-4 pb-3 border-b border-hairline flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">
                  {item.shortDesc}
                </p>
                <p className="text-xs text-leaf mt-1.5 leading-relaxed">
                  <span className="font-semibold">Cocok untuk:</span>{" "}
                  {item.bestFor}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-serif text-base sm:text-lg font-semibold text-maroon">
                  {item.priceLabel}
                </p>
                <div className="flex items-center justify-end gap-3 mt-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveModalItem(item)}
                    className="text-xs text-muted hover:text-ink underline underline-offset-2 cursor-pointer transition-colors"
                  >
                    Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => openOrderDrawer(item.id)}
                    className="text-xs font-semibold text-maroon hover:text-maroon-dark cursor-pointer transition-colors"
                  >
                    Pesan →
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <MenuModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
        onOrder={handleOrderFromModal}
      />
    </section>
  );
}
