import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CONTACT, SITE } from "@/lib/data";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Vishal Offset — Offset & Digital Printing in Vadodara",
    template: "%s · Vishal Offset",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Vishal Offset — Prints that speak volumes",
    description: SITE.description,
  },
  twitter: { card: "summary", title: "Vishal Offset", description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#F5F0E8",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  telephone: CONTACT.phone1Tel,
  email: CONTACT.email,
  foundingDate: "1998",
  openingHours: "Mo-Sa 10:30-19:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-1, Sardar Estate, Road No-1, Ajwa Road",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    postalCode: "390019",
    addressCountry: "IN",
  },
  sameAs: [CONTACT.instagramPress, CONTACT.instagramSajavvat],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable} ${plexMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // Static, trusted data; "<" escaped so the JSON can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
