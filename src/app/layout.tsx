import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MotionProvider } from "@/components/MotionProvider";
import { OrganizationJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/company";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.companyName} (${siteConfig.brandName}) | Heavy Steel Fabrication, Erection & Construction`,
    template: `%s | ${siteConfig.companyName} (${siteConfig.brandName})`,
  },
  description:
    "Sri Murugan Engineering Company (SMEC) delivers heavy steel fabrication, structural steel erection, engineering, construction, and industrial contract solutions in Sriperumbudur, Tamil Nadu.",
  keywords: [
    "Sri Murugan Engineering Company",
    "SMEC",
    "Heavy Steel Fabrication",
    "Steel Erection",
    "Industrial Engineering Sriperumbudur",
    "Industrial Construction Kanchipuram",
    "Structural Steel Fabrication Tamil Nadu",
    "Industrial Contracts",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.companyName} (${siteConfig.brandName})`,
    title: `${siteConfig.companyName} (${siteConfig.brandName}) | Engineering Strength. Building Excellence.`,
    description: siteConfig.heroSubheading,
    images: [
      {
        url: "/images/industrial/hero-steel-erection.jpg",
        width: 1408,
        height: 768,
        alt: "Heavy structural steel erection by Sri Murugan Engineering Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.companyName} (${siteConfig.brandName})`,
    description: siteConfig.heroSubheading,
    images: ["/images/industrial/hero-steel-erection.jpg"],
  },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
    >
      <body className="font-sans text-[#182333] antialiased bg-white">
        <OrganizationJsonLd />
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
