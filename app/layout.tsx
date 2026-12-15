import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.rescuesmart.de/#organization",
  name: "Rescue Smart",
  url: "https://www.rescuesmart.de/",
  description:
    "Erste-Hilfe-Kurse nach DGUV und FeV für Betriebe, Führerschein und Organisationen als offener Kurs in Berg oder als Inhouse-Schulung.",
  logo: "https://www.rescuesmart.de/logo.png",
  image: "https://www.rescuesmart.de/logo.png",
  telephone: "+4981714808856",
  email: "rescuesmart@anabellehofner.de",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Wolfratshauser Str. 15",
    postalCode: "82335",
    addressLocality: "Berg",
    addressCountry: "DE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.9278261,
    longitude: 11.397114,
  },
  founder: { "@id": "https://www.rescuesmart.de/#anabelle-hofner" },
  hasMap: "https://maps.google.com/?cid=6055200068506144355",
  knowsLanguage: ["de", "en"],
  // Only list profiles that exist and carry the same name, address and phone
  // (LinkedIn, Xing, Facebook, Instagram, YouTube, directories). Add them here.
  sameAs: ["https://maps.google.com/?cid=6055200068506144355"],
  areaServed: [
    { "@type": "AdministrativeArea", name: "Landkreis Starnberg" },
    {
      "@type": "AdministrativeArea",
      name: "Landkreis Bad Tölz-Wolfratshausen",
    },
    { "@type": "AdministrativeArea", name: "Landkreis Weilheim-Schongau" },
    { "@type": "City", name: "München" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.rescuesmart.de/#anabelle-hofner",
  name: "Anabelle Hofner",
  jobTitle: "Trainerin für Erste Hilfe und Gründerin von Rescue Smart",
  description:
    "Physiotherapeutin, staatlich geprüfte Kinderpflegerin und ehrenamtliche Rettungssanitäterin; zertifizierte MHFA- und MHFA-Youth-Ersthelferin.",
  url: "https://www.rescuesmart.de/about",
  knowsAbout: [
    "Erste Hilfe",
    "Herz-Lungen-Wiederbelebung",
    "AED",
    "Mental Health First Aid",
  ],
  worksFor: { "@id": "https://www.rescuesmart.de/#organization" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.rescuesmart.de/#website",
  url: "https://www.rescuesmart.de/",
  name: "Rescue Smart",
  inLanguage: "de",
  publisher: { "@id": "https://www.rescuesmart.de/#organization" },
};

export const metadata: Metadata = {
  title: {
    default: "Rescue Smart: Erste-Hilfe-Kurse für Betriebe & Führerschein",
    template: "%s | Rescue Smart",
  },
  description:
    "Rescue Smart bietet DGUV- und FeV-konforme Erste-Hilfe-Kurse für Unternehmen und Führerschein. Exzellente Schulungen aus der Praxis für die Praxis.",
  metadataBase: new URL("https://www.rescuesmart.de"),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Rescue Smart",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="flex min-h-screen flex-col bg-white text-slate-800 antialiased">
        {[organizationJsonLd, personJsonLd, websiteJsonLd].map((jsonLd) => (
          <script
            key={jsonLd["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
            }}
          />
        ))}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Zum Hauptinhalt springen
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
