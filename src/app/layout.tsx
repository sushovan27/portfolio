import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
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
      className={`${serif.variable} ${sans.variable} ${mono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before paint, so scroll reveals never flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
