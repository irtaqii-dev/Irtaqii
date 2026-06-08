import type { Metadata } from "next";
import { Inter, Playfair_Display, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Irtaqii — Apprenez le Coran en ligne avec des tuteurs qualifiés",
  description:
    "Irtaqii est la plateforme d'apprentissage du Coran en ligne qui connecte élèves et tuteurs qualifiés pour des cours personnalisés de Tajweed, Hifdh et lecture du Quran.",
  keywords:
    "Coran, Quran, Tajweed, Hifdh, apprentissage, tuteur, cours en ligne, Islam",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${playfair.variable} ${cinzel.variable}`}
    >
      <body className={`${inter.className} antialiased bg-[#F9F7F2]`}>
        {children}
      </body>
    </html>
  );
}