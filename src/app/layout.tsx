import type { Metadata } from "next";
import { Nunito, Yatra_One, Tiro_Devanagari_Hindi } from "next/font/google";
import { QueryProvider } from "@/components/providers/QueryProvider";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const yatraOne = Yatra_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yatra",
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KaamHub — Nepal's Freelance Marketplace",
    template: "%s | KaamHub",
  },
  description:
    "Connect with skilled Nepali freelancers. Find design, development, writing, and more — paid in NPR.",
  keywords: ["freelance", "Nepal", "Nepali freelancers", "hire", "kaamhub"],
  openGraph: {
    title: "KaamHub — Nepal's Freelance Marketplace",
    description: "Find & hire talented Nepali freelancers.",
    locale: "en_NP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${yatraOne.variable} ${tiroDevanagari.variable}`}>
      <body className="font-sans bg-snow antialiased">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
