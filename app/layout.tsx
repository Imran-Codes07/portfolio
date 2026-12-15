import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./data";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const serif = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Muhammad Imran · AI Engineer";
const description =
  "AI engineer who takes AI from model to production: Flutter and Supabase apps, LLM content pipelines, voice agents and MLOps. Lead developer of Placefy, builder of Updater.sk.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s · Muhammad Imran" },
  description,
  keywords: [
    "Muhammad Imran",
    "AI engineer",
    "MLOps",
    "LLM",
    "Flutter",
    "Supabase",
    "n8n",
    "Claude API",
    "NUTECH",
    "Islamabad",
  ],
  authors: [{ name: "Muhammad Imran", url: SITE_URL }],
  creator: "Muhammad Imran",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Muhammad Imran",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafbfd",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="label sr-only z-[100] rounded bg-signal px-3 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
