export type MenuCategory = "all" | "nasi" | "tumpeng" | "camilan";

export type MenuItemCategory = Exclude<MenuCategory, "all">;

export type TapeClass = "tape-top" | "tape-corner-l" | "tape-corner-r";

export type PackageId = "paket-harian" | "paket-acara" | "paket-kustom";

export type MenuItemId =
  | "nasi-ayam-bakar"
  | "nasi-kuning-tumpeng"
  | "paket-nasi-bulat"
  | "gorengan-renyah";

export type CatalogItemId = PackageId | MenuItemId;

export interface NavLink {
  label: string;
  mobileLabel: string;
  href: string;
}

export interface MenuFilterOption {
  id: MenuCategory;
  label: string;
}

export interface MenuCatalogItem {
  id: MenuItemId;
  name: string;
  category: MenuItemCategory;
  categoryLabel: string;
  priceLabel: string;
  note: string;
  tapeClass: TapeClass;
  unit: string;
  min: number;
  max: number;
  defQty: number;
  image: string;
  imageAlt: string;
  shortDesc: string;
  fullDesc: string;
  bestFor: string;
  selectLabel: string;
}

export interface CateringPackage {
  id: PackageId;
  code: string;
  name: string;
  badge?: string;
  occasions: string;
  headline: string;
  includes: string;
  priceRange: string;
  priceSubtext: string;
  ctaLabel: string;
  variant: "default" | "featured" | "leaf";
  unit: string;
  min: number | null;
  max: number | null;
  defQty: number;
  selectLabel: string;
}

export interface CustomerReview {
  quote: string;
  name: string;
  location: string;
}

export interface EventOption {
  value: string;
  label: string;
}

export interface OrderCatalogItem {
  id: CatalogItemId;
  name: string;
  unit: string;
  min: number | null;
  max: number | null;
  defQty: number;
}
