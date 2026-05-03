import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TaxLimit — Biuro Rachunkowe Warszawa | Księgowość i Doradztwo Podatkowe",
  description:
    "TaxLimit to biuro rachunkowe w Warszawie. Księgowość dla JDG i spółek, doradztwo podatkowe, kadry i płace. 15 lat doświadczenia. 84% klientów obniżyło podatki.",
  keywords: [
    "biuro rachunkowe Warszawa",
    "księgowość Warszawa",
    "doradztwo podatkowe",
    "KPiR",
    "ryczałt",
    "pełna księgowość",
    "kadry i płace",
    "optymalizacja podatkowa",
  ],
  metadataBase: new URL("https://taxlimit.pl"),
  alternates: {
    canonical: "https://taxlimit.pl",
  },
  openGraph: {
    title: "TaxLimit — Biuro Rachunkowe Warszawa",
    description:
      "Księgowość dla JDG i spółek, doradztwo podatkowe, kadry i płace. 15 lat doświadczenia. 84% klientów obniżyło podatki.",
    url: "https://taxlimit.pl",
    siteName: "TaxLimit",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "https://taxlimit.pl/og-image.png",
        width: 1200,
        height: 630,
        alt: "TaxLimit — Biuro Rachunkowe Warszawa",
      },
    ],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "TaxLimit — Orzechowski & Zawadzki Biuro Rachunkowe",
  url: "https://taxlimit.pl",
  telephone: "+48508404504",
  email: "biuro@taxlimit.pl",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Grażyny 15/lok. 228",
    addressLocality: "Warszawa",
    postalCode: "02-548",
    addressCountry: "PL",
  },
  openingHours: "Mo-Fr 08:00-16:00",
  priceRange: "od 249 zł/mies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
