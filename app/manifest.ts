import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nabila Katering — Masakan Rumahan Asli Lakbok, Ciamis",
    short_name: "Nabila Katering",
    description:
      "Dimasak harian dari bahan segar pilihan dan bumbu rumahan yang meresap. Melayani pesanan katering khusus area Kecamatan Lakbok & Kabupaten Ciamis, Jawa Barat.",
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
