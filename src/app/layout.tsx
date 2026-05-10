import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OgouExpress — Livraison rapide à Abidjan",
  description:
    "OgouExpress, votre service de livraison rapide et fiable à Abidjan. Colis livrés en moins de 2h, partout dans la capitale ivoirienne.",
  keywords: ["livraison", "Abidjan", "Côte d'Ivoire", "express", "coursier", "OgouExpress"],
  authors: [{ name: "OgouExpress" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "OgouExpress — Livraison rapide à Abidjan",
    description: "Votre service de livraison rapide et fiable à Abidjan",
    siteName: "OgouExpress",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} antialiased bg-[#0D0D12] text-[#FAF8F5]`}
      >
        {/* SVG Noise Filter */}
        <svg className="absolute w-0 h-0">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
        </svg>
        <div className="noise-overlay" style={{ filter: "url(#noiseFilter)" }} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
