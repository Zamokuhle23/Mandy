import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zamokuhle Masondo — Software Engineer",
    short_name: "Zamokuhle",
    description:
      "Interactive portfolio of Zamokuhle Masondo — Software Engineer, AI Engineer and Python Developer.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#050507",
    theme_color: "#070a10",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
