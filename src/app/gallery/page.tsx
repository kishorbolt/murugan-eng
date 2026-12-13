import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GalleryClient } from "@/components/GalleryClient";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the SMEC industrial gallery featuring steel fabrication, structural steel, industrial construction, factory buildings, steel erection, and engineering works.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: `Gallery | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Filterable visual gallery of industrial steel fabrication, structural steelwork, factory buildings, and engineering operations.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industrial Gallery"
        title="Fabrication, Erection & Engineering Visuals"
        description="Filter by industrial discipline and click any visual to view full-screen details."
        breadcrumbLabel="Gallery"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryClient />
        </div>
      </section>

      <ProjectEnquiryCta />
    </>
  );
}
