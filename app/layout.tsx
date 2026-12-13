import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import React, { Suspense } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { OrderProvider } from "@/components/order-provider";
import {
  CATERING_PACKAGES,
  GOOGLE_MAPS_URL,
  HERO_IMAGE,
  MENU_ITEMS,
} from "@/constants";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const SITE_URL = "https://nabilacatering.web.id";
const SITE_TITLE = "Catering Lakbok Ciamis Mulai Rp 14rb | Nabila Katering";
const SITE_DESCRIPTION =
  "Jasa catering & nasi box rumahan khusus wilayah Kecamatan Lakbok, Ciamis mulai Rp 14.000/pack. Tersedia ayam bakar, tumpeng & paket syukuran. Pesan via WA!";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Nabila Katering",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "catering lakbok",
    "katering lakbok",
    "catering lakbok ciamis",
    "nabila katering",
    "nasi box lakbok",
    "nasi kotak lakbok",
    "nasi tumpeng lakbok ciamis",
    "ayam bakar lakbok",
    "masakan rumahan lakbok",
    "jasa catering ciamis",
  ],
  authors: [{ name: "Nabila Katering" }],
  creator: "Nabila Katering",
  publisher: "Nabila Katering",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Nabila Katering",
    images: [
      {
        url: HERO_IMAGE,
        width: 1000,
        height: 750,
        alt: "Hidangan Nasi Kuning Tumpeng dan Ayam Bakar Nabila Katering Lakbok, Ciamis",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "Jasa catering & nasi box rumahan khusus Kecamatan Lakbok, Ciamis mulai Rp 14.000/pack. Ayam bakar, tumpeng & paket syukuran.",
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: "Nabila Katering",
    logo: `${SITE_URL}/logo.png`,
    image: [
      `${SITE_URL}${HERO_IMAGE}`,
      ...MENU_ITEMS.map((item) => `${SITE_URL}${item.image}`),
    ],
    description:
      "Jasa catering masakan rumahan khusus wilayah Kecamatan Lakbok, Kabupaten Ciamis. Melayani nasi box, nasi ayam bakar, nasi kuning tumpeng, dan paket syukuran — bisa ambil langsung di dapur Desa Baregbeg.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Desa Baregbeg",
      addressLocality: "Kec. Lakbok, Kabupaten Ciamis",
      addressRegion: "Jawa Barat",
      postalCode: "46385",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Kecamatan Lakbok, Kabupaten Ciamis, Jawa Barat",
    },
    hasMap: GOOGLE_MAPS_URL,
    url: SITE_URL,
    telephone: "+62-831-1765-6712",
    servesCuisine: ["Indonesian", "Sundanese", "Javanese"],
    priceRange: "Rp 14.000 - Rp 48.000",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Paket & Menu Katering Nabila Katering Lakbok",
      itemListElement: [
        ...CATERING_PACKAGES.map((pkg) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `${pkg.name} (${pkg.occasions})`,
            description: `${pkg.headline} ${pkg.includes}`,
          },
          ...(pkg.min !== null && pkg.max !== null
            ? {
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: pkg.min,
                  maxPrice: pkg.max,
                  priceCurrency: "IDR",
                },
              }
            : {}),
        })),
        ...MENU_ITEMS.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "MenuItem",
            name: item.name,
            description: item.shortDesc,
            image: `${SITE_URL}${item.image}`,
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: item.min,
            maxPrice: item.max,
            priceCurrency: "IDR",
          },
        })),
      ],
    },
  };

  return (
    <html
      lang="id"
      className={`scroll-smooth ${plusJakartaSans.variable} ${fraunces.variable} ${caveat.variable}`}
    >
      <head>
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-cream text-ink selection:bg-maroon selection:text-cream antialiased">
        <OrderProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </OrderProvider>
        <Suspense fallback={null}>
          <GoogleAnalytics gaId="G-ZTE7F851H5" />
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
