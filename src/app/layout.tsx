import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Anik Das — AI/ML Developer, Researcher & Creative Technologist",
  description:
    "Personal portfolio of Anik Das — B.Tech CSE (AI & ML) student, AMRIT 2026 oral research presenter (ClariMed AI), computer vision developer, and product builder.",
  keywords: [
    "Anik Das",
    "AI/ML Developer",
    "AI Researcher",
    "ClariMed AI",
    "AMRIT 2026",
    "Computer Vision",
    "NLP",
    "Assamese NLP",
    "Bengali NLP",
    "WasteLens AI",
    "FitForge",
  ],
  authors: [{ name: "Anik Das" }],
  openGraph: {
    title: "Anik Das — Intelligent Systems & Digital Experiences",
    description:
      "Research-driven thinking. Engineering-focused execution. Building technology with purpose.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${notoBengali.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#111518] text-[#F4F3EE] antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <CustomCursor />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
