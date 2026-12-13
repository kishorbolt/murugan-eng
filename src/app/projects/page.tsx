import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProjectsPortfolioClient } from "@/components/ProjectsPortfolioClient";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore SMEC's industrial project categories covering Structural Steel Fabrication, Industrial Steel Buildings, Steel Erection, Construction Works, and Industrial Infrastructure.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Illustrative industrial project categories across structural steel fabrication, steel erection, industrial steel buildings, and civil construction works.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Portfolio"
        title="Industrial Scope & Capability Showcase"
        description="Browse the structural steel, industrial building, erection, and civil infrastructure categories executed by Sri Murugan Engineering Company."
        breadcrumbLabel="Projects"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ProjectsPortfolioClient />
        </div>
      </section>

      <ProjectEnquiryCta />
    </>
  );
}
