import React from "react";
import { siteConfig } from "@/data/company";

export function OrganizationJsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: siteConfig.companyName,
    alternateName: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}${siteConfig.logo.src}`,
    image: `${siteConfig.siteUrl}/images/industrial/hero-steel-erection.jpg`,
    description: siteConfig.heroSubheading,
    telephone: siteConfig.whatsapp.display,
    email: siteConfig.emails[0],
    taxID: siteConfig.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: "Sriperumbudur",
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    hasMap: siteConfig.googleMapsUrl,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.whatsapp.display,
        contactType: "customer service",
        email: siteConfig.emails[0],
        availableLanguage: ["English", "Tamil"],
      },
    ],
    knowsAbout: [
      "Heavy Steel Fabrication",
      "Structural Steel Erection",
      "Industrial Engineering",
      "Industrial Construction",
      "Industrial Contracts",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
    />
  );
}
