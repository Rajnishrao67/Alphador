import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALPHADOR Perfumes | One Spray. Total Obsession.",
  description:
    "Haute Parfumerie Extraits de Parfum. Discover Scarface, Addyction, Lethal Dose, Vortex, Regal Voyage, Assassin, Velvet Vanilla, Eclipse, Adrenaline Oud, and Aura in an interactive 3D Maison.",
  openGraph: {
    title: "ALPHADOR Perfumes | One Spray. Total Obsession.",
    description: "Too addictive to be legal. Explore Alphador's Extrait de Parfum Maison in 3D.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable} antialiased`}>
      <body className="min-h-screen bg-[#050505] text-[#f1ece2] font-sans selection:bg-[#c9a45c]/30">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
