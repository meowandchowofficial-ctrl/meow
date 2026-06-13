import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meow & Chow | Premium Nutrition & Wellness for Dogs & Cats",
  description:
    "Scientifically formulated supplements and nutrition solutions for dogs and cats. Veterinary recommended premium pet wellness by Meow & Chow Private Limited.",
  keywords: [
    "pet supplements",
    "dog nutrition",
    "cat wellness",
    "veterinary supplements",
    "Meow and Chow",
    "premium pet care",
  ],
  openGraph: {
    title: "Meow & Chow | Premium Nutrition & Wellness",
    description:
      "Nourishing paws, happy hearts. Premium supplements for dogs and cats.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
