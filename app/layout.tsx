import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import React, { Suspense } from "react";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { OrderProvider } from "@/components/order-provider";
import { FACEBOOK_URL, HERO_IMAGE, INSTAGRAM_URL } from "@/constants";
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
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nabilacatering.web.id"),
  title: {
    default: "Nabila Katering — Masakan Rumahan Asli Lakbok, Ciamis",
    template: "%s | Nabila Katering",
  },
  description:
    "Dimasak harian dari bahan segar pilihan dan bumbu rumahan yang meresap. Melayani pesanan katering khusus area Kecamatan Lakbok & Kabupaten Ciamis, Jawa Barat.",
  keywords: [
    "catering ciamis",
    "catering lakbok",
    "nabila katering",
    "masakan rumahan lakbok",
    "nasi tumpeng ciamis",
    "ayam bakar lakbok",
    "jasa catering ciamis",
    "catering murah ciamis",
    "pesan catering lakbok",
    "katering acara ciamis",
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
    url: "https://nabilacatering.web.id",
    title: "Nabila Katering — Masakan Rumahan Asli Lakbok, Ciamis",
    description:
      "Dimasak harian dari bahan segar pilihan dan bumbu rumahan yang meresap untuk syukuran, kepungan, arisan, hingga makan siang di Lakbok & Ciamis.",
    siteName: "Nabila Katering",
    images: [
      {
        url: HERO_IMAGE,
        width: 1000,
        height: 750,
        alt: "Hidangan Nasi Kuning Tumpeng dan Ayam Bakar Nabila Katering",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nabilacatering.web.id",
    title: "Nabila Katering — Masakan Rumahan Asli Lakbok, Ciamis",
    description:
      "Masakan rumahan hangat untuk setiap acara keluarga di Lakbok dan Ciamis.",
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
    canonical: "https://nabilacatering.web.id",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://nabilacatering.web.id",
    name: "Nabila Katering",
    image: `https://nabilacatering.web.id${HERO_IMAGE}`,
    description:
      "Masakan rumahan ibu, hangat untuk setiap acara keluarga. Melayani pesanan khusus area Kecamatan Lakbok & Kabupaten Ciamis, Jawa Barat.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "RT 08 RW 03, Desa Baregbeg",
      addressLocality: "Lakbok",
      addressRegion: "Jawa Barat",
      postalCode: "46385",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-7.402893",
      longitude: "108.683532",
    },
    url: "https://nabilacatering.web.id",
    telephone: "+62-831-1765-6712",
    servesCuisine: "Indonesian",
    priceRange: "Rp 12.000 - Rp 40.000",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "4",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
    sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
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
