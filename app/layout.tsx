import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "./data";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import SmoothScroll from "./components/SmoothScroll";

const inter = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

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
  themeColor: "#0a1929",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${GeistMono.variable} ${serif.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('mi-boot')!=='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('booting')}catch(e){}",
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <div id="boot-cover" aria-hidden className="fixed inset-0 z-[99] hidden bg-deep" />
        <a
          href="#main"
          className="label sr-only z-[100] rounded bg-signal px-3 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Loader />
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
