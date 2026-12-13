import type { MetadataRoute } from "next";
import { HERO_IMAGE, MENU_ITEMS } from "@/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nabilacatering.web.id";

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-13",
      images: [
        `${baseUrl}${HERO_IMAGE}`,
        ...MENU_ITEMS.map((item) => `${baseUrl}${item.image}`),
      ],
    },
  ];
}
