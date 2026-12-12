import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Lets "Add to Home Screen" use the right name, colours and icon.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sushovan Halder · Student builder",
    short_name: "Sushovan",
    description: "Portfolio of Sushovan Halder, a first-year B.Tech CSE student at MAKAUT.",
    start_url: "/",
    display: "browser",
    background_color: "#0B0B0A",
    theme_color: "#0B0B0A",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
