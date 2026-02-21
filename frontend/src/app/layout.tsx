import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahdcoiff.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
    "coiffure femme",
    "coiffure homme",
    "produits capillaires",
    "SahDCoiff",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "SahDCoiff",
    title: "SahDCoiff | Salon de coiffure",
    description:
      "Votre salon de coiffure expert en coupes, colorations et coiffures tendances.",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="" />
      </head>
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
