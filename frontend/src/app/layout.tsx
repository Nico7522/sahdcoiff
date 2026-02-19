import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SahDCoiff | Salon de coiffure",
    template: "%s | SahDCoiff",
  },
  description:
    "SahDCoiff, votre salon de coiffure expert en coupes, colorations et coiffures tendances. Découvrez nos réalisations et nos produits.",
  keywords: [
    "coiffeur",
    "salon de coiffure",
    "coupe",
    "coloration",
    "SahDCoiff",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
