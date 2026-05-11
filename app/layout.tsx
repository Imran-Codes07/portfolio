import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Nav from "./components/Nav";
import PageIntro from "./components/PageIntro";
import ScrollProgress from "./components/ScrollProgress";

const instrumentItalic = Instrument_Serif({
  variable: "--font-display-italic",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammadimran.dev"),
  title: {
    default: "Muhammad Imran, AI/ML Developer",
    template: "%s, Muhammad Imran",
  },
  description:
    "AI/ML developer and full-stack engineer building production AI platforms, automation pipelines, and AI-integrated systems. Currently working on Updater.sk and Placefy.",
  keywords: [
    "AI engineer",
    "ML developer",
    "full-stack developer",
    "Next.js",
    "Supabase",
    "n8n",
    "Claude API",
    "Pakistan",
    "portfolio",
  ],
  authors: [{ name: "Muhammad Imran" }],
  creator: "Muhammad Imran",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muhammadimran.dev",
    title: "Muhammad Imran, AI/ML Developer",
    description:
      "AI/ML developer building production AI platforms and automation pipelines.",
    siteName: "Muhammad Imran",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Imran, AI/ML Developer",
    description:
      "AI/ML developer building production AI platforms and automation pipelines.",
    creator: "@muhammad_imran",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentItalic.variable}`}
    >
      <body className="bg-bg-base text-text-primary font-sans antialiased">
        <PageIntro />
        <ScrollProgress />
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
