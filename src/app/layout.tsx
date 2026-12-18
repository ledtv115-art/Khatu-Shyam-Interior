import type { Metadata, Viewport } from "next";
import { Sora, DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#17283B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "KHATU SHYAM INTERIOR | Luxury Interior Design Studio in Ludhiana",
  description:
    "Crafting Spaces. Defining Lifestyle. Khatu Shyam Interior offers bespoke residential, commercial, modular kitchen, bedroom, and turnkey interior design solutions in Ludhiana, Punjab.",
  keywords: [
    "Khatu Shyam Interior",
    "Interior Designer Ludhiana",
    "Luxury Interior Design Punjab",
    "Modular Kitchen Ludhiana",
    "Residential Interior Design",
    "Commercial Interiors Ludhiana",
    "Turnkey Interior Solutions",
    "Gill Road Janta Nagar Interior Designer",
  ],
  authors: [{ name: "Khatu Shyam Interior" }],
  openGraph: {
    title: "KHATU SHYAM INTERIOR — Crafting Spaces. Defining Lifestyle.",
    description:
      "Architectural interior design studio in Ludhiana specializing in luxury residences, modular kitchens, commercial interiors, and turnkey execution.",
    type: "website",
    locale: "en_IN",
    siteName: "Khatu Shyam Interior",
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
      className={`${sora.variable} ${dmSerifDisplay.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="font-body antialiased bg-mist text-charcoal overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
