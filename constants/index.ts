import type {
  CatalogItemId,
  CateringPackage,
  CustomerReview,
  EventOption,
  MenuCatalogItem,
  MenuFilterOption,
  NavLink,
  OrderCatalogItem,
} from "@/types";

export const WA_NUMBER = "6283117656712";
export const WHATSAPP_URL = `https://wa.me/${WA_NUMBER}`;
export const WHATSAPP_INQUIRY_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  "Halo Nabila Katering, saya ingin tanya menu katering."
)}`;
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Nabila+Katering+HMWM%2BVR6+Baregbeg+Lakbok+Ciamis";

export const BUSINESS_PHONE = "+62 831 1765 6712";
export const BUSINESS_TEL_HREF = `tel:+${WA_NUMBER}`;
export const BUSINESS_ADDRESS =
  "Desa Baregbeg, Kec. Lakbok, Kabupaten Ciamis, Jawa Barat 46385";

export const HERO_IMAGE = "/images/hero-tumpeng-ayam.jpg";

export const NAV_LINKS: NavLink[] = [
  { label: "Katalog Menu", mobileLabel: "Katalog Menu", href: "#katalog" },
  { label: "Daftar Paket", mobileLabel: "Daftar Paket", href: "#paket" },
  { label: "Ulasan", mobileLabel: "Ulasan Pelanggan", href: "#ulasan" },
  { label: "Lokasi", mobileLabel: "Lokasi & Kontak", href: "#lokasi" },
];

export const HERO_METADATA = [
  { label: "Area Layanan", value: "Khusus Lakbok, Ciamis" },
  { label: "Paket Mulai", value: "Rp 14.000 / pack" },
  { label: "Penilaian Warga", value: "5.0 ★ di Google Maps" },
  { label: "WhatsApp Dapur", value: BUSINESS_PHONE },
] as const;

export const MENU_FILTERS: MenuFilterOption[] = [
  { id: "all", label: "Semua Menu" },
  { id: "nasi", label: "Nasi & Lauk" },
  { id: "tumpeng", label: "Tumpeng" },
  { id: "camilan", label: "Camilan" },
];

export const MENU_ITEMS: MenuCatalogItem[] = [
  {
    id: "nasi-ayam-bakar",
    name: "Nasi Ayam Bakar",
    category: "nasi",
    categoryLabel: "Nasi & Lauk",
    priceLabel: "Mulai Rp 14.000",
    note: "Bumbu kecap meresap sampai dalam",
    tapeClass: "tape-corner-l",
    unit: "porsi",
    min: 14000,
    max: 18000,
    defQty: 30,
    image: "/images/menu-nasi-ayam-bakar.jpg",
    imageAlt:
      "Hidangan Nasi Ayam Bakar bumbu kecap dengan lalapan segar dan sambal terasi dari Nabila Katering Lakbok, Ciamis",
    shortDesc:
      "Ayam bakar bumbu rempah & kecap, nasi hangat, lalapan segar, dan sambal terasi rumahan — tersedia kemasan nasi box / kotak.",
    fullDesc:
      "Menu paling sering dipuji pelanggan sekitar Lakbok — ayam diungkep bumbu rempah lalu dibakar dengan olesan kecap manis gurih, disajikan bersama nasi pulen, lalapan segar, dan sambal ulek.",
    bestFor: "Makan siang kantor, syukuran keluarga, dan jamuan tamu.",
    selectLabel: "Nasi Ayam Bakar (Mulai Rp 14.000 / porsi)",
  },
  {
    id: "nasi-kuning-tumpeng",
    name: "Nasi Kuning Tumpeng",
    category: "tumpeng",
    categoryLabel: "Tumpeng Acara",
    priceLabel: "Mulai Rp 120.000",
    note: "Siap antar untuk syukuran & selamatan",
    tapeClass: "tape-corner-r",
    unit: "tampah",
    min: 120000,
    max: 300000,
    defQty: 1,
    image: "/images/menu-nasi-kuning-tumpeng.jpg",
    imageAlt:
      "Nasi Kuning Tumpeng tampah beralas daun pisang dengan ayam bumbu, perkedel, telur iris, dan orek tempe buatan Nabila Katering Lakbok",
    shortDesc:
      "Nasi kuning wangi kunyit & santan dengan lauk komplit tertata rapi di atas tampah daun pisang.",
    fullDesc:
      "Tumpeng nasi kuning gurih dilengkapi ayam bumbu, perkedel kentang, telur iris, orek tempe, lalapan segar, dan sambal. Ukuran tampah bisa disesuaikan jumlah tamu acara Anda.",
    bestFor: "Syukuran rumah, ulang tahun, selamatan, dan peresmian.",
    selectLabel: "Nasi Kuning Tumpeng (Mulai Rp 120.000 / tampah)",
  },
  {
    id: "paket-nasi-bulat",
    name: "Paket Nasi Bulat",
    category: "nasi",
    categoryLabel: "Nasi & Lauk",
    priceLabel: "Mulai Rp 18.000",
    note: "Praktis & rapi buat syukuran & kepungan",
    tapeClass: "tape-top",
    unit: "pack",
    min: 18000,
    max: 24000,
    defQty: 30,
    image: "/images/menu-paket-nasi-bulat.jpg",
    imageAlt:
      "Paket Nasi Bulat beralas daun pisang dengan lauk utama, telur, sayur, dan sambal untuk acara syukuran dan kepungan di Lakbok",
    shortDesc:
      "Alternatif praktis selain nasi box / nasi kotak: mangkuk bulat beralas daun pisang berisi nasi, lauk utama, telur, sayur, dan sambal.",
    fullDesc:
      "Pilihan rapi dan praktis untuk dibagikan langsung kepada tamu acara. Wadah bulat kokoh dengan porsi nasi dan lauk seimbang yang tetap hangat sampai tujuan.",
    bestFor: "Tradisi kepungan, pengajian, dan acara kumpul keluarga.",
    selectLabel: "Paket Nasi Bulat (Mulai Rp 18.000 / pack)",
  },
  {
    id: "gorengan-renyah",
    name: "Gorengan Renyah",
    category: "camilan",
    categoryLabel: "Camilan Hangat",
    priceLabel: "Mulai Rp 1.000",
    note: "Digoreng hangat menjelang antar",
    tapeClass: "tape-corner-l",
    unit: "pcs",
    min: 1000,
    max: 1500,
    defQty: 50,
    image: "/images/menu-gorengan-renyah.jpg",
    imageAlt:
      "Aneka gorengan renyah hangat berupa bakwan sayur, tahu isi, dan tempe goreng dari Nabila Katering Lakbok, Ciamis",
    shortDesc:
      "Aneka bakwan sayur, tahu isi, dan tempe goreng renyah hangat untuk suguhan tamu.",
    fullDesc:
      "Gorengan rumahan yang digoreng sesaat sebelum pengantaran supaya tetap renyah dan hangat saat disajikan bersama cabai rawit segar.",
    bestFor: "Arisan, pengajian, rapat warga, dan pendamping teh hangat.",
    selectLabel: "Gorengan Renyah (Mulai Rp 1.000 / pcs)",
  },
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "paket-harian",
    code: "Paket 01",
    name: "Paket Harian",
    occasions: "Syukuran · Arisan · Makan Siang",
    headline: "Porsi terjangkau dengan cita rasa rumahan yang bikin nagih.",
    includes:
      "Termasuk: Menu utama pilihan Anda, wadah makan standar, opsi camilan pendamping.",
    priceRange: "Rp 14.000 – 18.000",
    priceSubtext: "per pack",
    ctaLabel: "Pilih Paket →",
    variant: "default",
    unit: "pack",
    min: 14000,
    max: 18000,
    defQty: 25,
    selectLabel: "Paket Harian (Rp 14.000 – Rp 18.000 / pack)",
  },
  {
    id: "paket-acara",
    code: "Paket 02",
    name: "Paket Acara",
    badge: "Terpopuler",
    occasions: "Kepungan · Syukuran · Reuni",
    headline:
      "Pilihan terbaik untuk tradisi kepungan, syukuran, atau reuni keluarga.",
    includes:
      "Termasuk: Menu utama pilihan Anda, wadah makan standar, camilan pendamping, dan minuman pilihan.",
    priceRange: "Rp 28.000 – 48.000",
    priceSubtext: "per pack",
    ctaLabel: "Pilih Paket →",
    variant: "featured",
    unit: "pack",
    min: 28000,
    max: 48000,
    defQty: 30,
    selectLabel: "Paket Acara — Terpopuler (Rp 28.000 – Rp 48.000 / pack)",
  },
  {
    id: "paket-kustom",
    code: "Paket 03",
    name: "Paket Kustom",
    occasions: "Acara Khusus · Bebas Susun",
    headline:
      "Ceritakan kebutuhan acara Anda — kami susunkan menu dari nol.",
    includes:
      "Termasuk: Menu bebas pilihan, porsi & wadah fleksibel, camilan, minuman, serta konsultasi menu gratis.",
    priceRange: "Sesuai Kebutuhan",
    priceSubtext: "konsultasi gratis",
    ctaLabel: "Diskusi Dulu →",
    variant: "leaf",
    unit: "pack",
    min: null,
    max: null,
    defQty: 50,
    selectLabel: "Paket Kustom (Harga sesuai kebutuhan)",
  },
];

export const ORDER_MENU_SELECT_ORDER: MenuCatalogItem["id"][] = [
  "nasi-ayam-bakar",
  "paket-nasi-bulat",
  "nasi-kuning-tumpeng",
  "gorengan-renyah",
];

export const EVENT_OPTIONS: EventOption[] = [
  { value: "Syukuran", label: "Syukuran" },
  { value: "Tradisi Kepungan", label: "Tradisi Kepungan" },
  { value: "Arisan", label: "Arisan" },
  { value: "Pengajian / Reuni Keluarga", label: "Pengajian / Reuni" },
  { value: "Makan Siang Kantor", label: "Makan Siang Kantor" },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    quote:
      "“Udah dua kali pesan buat acara keluarga, dan dua-duanya memuaskan. Ayam bakarnya bumbunya nresep banget, tamu sampai nambah!”",
    name: "Ibu Siti",
    location: "Lakbok, Ciamis",
  },
  {
    quote:
      "“Harganya sangat terjangkau tapi kualitasnya nggak murahan. Porsi cukup, makanan datang tepat waktu, dan memuaskan. Bakal pesan lagi!”",
    name: "Pak Darmawan",
    location: "Jamban, Lakbok",
  },
  {
    quote:
      "“Buat pengajian RT kemarin saya percayakan ke Nabila Katering. Hasilnya? Tamu pada tanya cateringnya mana — semua minta kontaknya!”",
    name: "Ibu Rahayati",
    location: "Cikawung, Lakbok",
  },
];

export function getOrderCatalogItem(id: CatalogItemId): OrderCatalogItem {
  const pkg = CATERING_PACKAGES.find((item) => item.id === id);
  if (pkg) {
    return {
      id: pkg.id,
      name: pkg.name,
      unit: pkg.unit,
      min: pkg.min,
      max: pkg.max,
      defQty: pkg.defQty,
    };
  }

  const menu = MENU_ITEMS.find((item) => item.id === id);
  if (menu) {
    return {
      id: menu.id,
      name: menu.name,
      unit: menu.unit,
      min: menu.min,
      max: menu.max,
      defQty: menu.defQty,
    };
  }

  const fallback = CATERING_PACKAGES[1];
  return {
    id: fallback.id,
    name: fallback.name,
    unit: fallback.unit,
    min: fallback.min,
    max: fallback.max,
    defQty: fallback.defQty,
  };
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
