import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nabila Katering — Catering Masakan Rumahan Lakbok, Ciamis",
    short_name: "Nabila Katering",
    description:
      "Jasa catering & nasi box masakan rumahan khusus wilayah Kecamatan Lakbok, Kabupaten Ciamis. Tersedia nasi ayam bakar, tumpeng, dan paket syukuran.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F5EC",
    theme_color: "#1F4730",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
    categories: ["food", "catering", "restaurant"],
    lang: "id",
    dir: "ltr",
  };
}
