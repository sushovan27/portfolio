import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

// Satoshi is served by Fontshare's API: its licence forbids putting the font files in a public repo.
// Variable upright (1) and italic (2). The CSP in next.config.js allows these two hosts.
const SATOSHI_CSS = "https://api.fontshare.com/v2/css?f[]=satoshi@1,2&display=swap";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Sushovan Halder is a first-year B.Tech CSE student at MAKAUT who learns by building: web platforms, hackathon projects, Linux tooling and security experiments.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sushovanhalder.me"),
  alternates: { canonical: "/" },
  title: "Sushovan Halder · Student builder",
  description,
  keywords: ["Sushovan Halder", "MAKAUT", "Computer Science", "Nectara", "Portfolio", "Web development", "Linux"],
  authors: [{ name: "Sushovan Halder" }],
  openGraph: {
    url: "https://sushovanhalder.me",
    title: "Sushovan Halder · Student builder",
    description,
    type: "website",
  },
  twitter: { card: "summary", title: "Sushovan Halder · Student builder", description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F4EF",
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
        {/* Marks JS as available before paint, so scroll reveals never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
