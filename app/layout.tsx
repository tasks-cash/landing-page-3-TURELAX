import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import PublicLayoutShell from "@/components/layout/PublicLayoutShell";
import Providers from "@/components/layout/Providers";
import { company } from "@/lib/config/company";
import { site } from "@/lib/config/site";
import { getLocale } from "@/lib/i18n";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.defaultTitle.fr,
    template: site.seo.titleTemplate.fr,
  },
  description: site.seo.description.fr,
  keywords: [
    "TURELAX",
    "mobilier bois",
    "produits en bois",
    "palettes",
    "emballages",
    "équipements professionnels",
    "sur mesure",
    "devis",
    "furniture",
    "wood products",
    "pallets",
    "packaging",
  ],
  applicationName: "TURELAX",
  authors: [{ name: "TURELAX" }],
  creator: "TURELAX",
  publisher: "TURELAX",
  openGraph: {
    type: "website",
    url: site.url,
    siteName: company.brand,
    title: site.seo.defaultTitle.fr,
    description: site.seo.description.fr,
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.defaultTitle.fr,
    description: site.seo.description.fr,
  },
  alternates: {
    canonical: "/",
    languages: { fr: "/", en: "/?lang=en" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  legalName: company.legalName,
  url: company.website,
  email: company.email,
  telephone: company.phone,
  slogan: company.slogan.fr,
  description: site.seo.description.fr,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.line1}, ${company.address.line2}`,
    postalCode: company.address.postalCode,
    addressLocality: company.address.city,
    addressCountry: company.address.countryCode,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${cormorant.variable} ${manrope.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased font-sans">
        <Providers>
          <PublicLayoutShell locale={locale}>{children}</PublicLayoutShell>
        </Providers>
      </body>
    </html>
  );
}