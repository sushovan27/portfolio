import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

// Satoshi is served by Fontshare's API: its licence forbids putting the font files in a public repo.
// Variable upright (1) and italic (2). The CSP in next.config.js allows these two hosts.
const SATOSHI_CSS = "https://api.fontshare.com/v2/css?f[]=satoshi@1,2&display=swap";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const SITE_URL = "https://sushovanhalder.me";
const title = "Sushovan Halder · Student builder";
const description =
  "Sushovan Halder is a first-year B.Tech CSE student at MAKAUT who learns by building: web platforms, hackathon projects, Linux tooling and security experiments.";

// The share image and Apple icon come from opengraph-image.tsx, twitter-image.tsx and apple-icon.tsx,
// which Next.js wires into these tags on its own.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: { default: title, template: "%s · Sushovan Halder" },
  description,
  applicationName: "Sushovan Halder",
  keywords: [
    "Sushovan Halder",
    "MAKAUT",
    "B.Tech CSE",
    "Computer Science student",
    "Portfolio",
    "Nectara",
    "SentiDose",
    "Web development",
    "Linux",
    "Security",
  ],
  authors: [{ name: "Sushovan Halder", url: SITE_URL }],
  creator: "Sushovan Halder",
  publisher: "Sushovan Halder",
  category: "technology",
  // Stops iOS from turning numbers and addresses in project copy into tap-to-call links.
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Sushovan Halder",
    locale: "en_IN",
    title,
    description,
    firstName: "Sushovan",
    lastName: "Halder",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={SATOSHI_CSS} />
        {/* Reveal targets start hidden (globals.css); without JavaScript, show them as-is. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
