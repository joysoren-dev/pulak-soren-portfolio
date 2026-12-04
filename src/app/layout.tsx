import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Syne,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Pulak Soren — Rotogravure, Packaging & Visual Communication Designer",
  description:
    "Portfolio of Pulak Soren — Rotogravure Graphic Designer, Print & Packaging Specialist, and Visual Communication Designer with 10+ years of experience in flexible packaging, labels, and brand identity.",
  keywords: [
    "Pulak Soren",
    "Rotogravure Graphic Designer",
    "Flexible Packaging Designer",
    "Print and Packaging Specialist",
    "Visual Communication Designer",
    "Label Design Bangladesh",
    "Brand Identity",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${syne.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas-dark text-ink-silver selection:bg-palette-lime selection:text-canvas-dark">
        {children}
      </body>
    </html>
  );
}
