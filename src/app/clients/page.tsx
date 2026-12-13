import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ClientsDirectoryClient } from "@/components/ClientsDirectoryClient";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "View the valuable industrial and corporate clients of Sri Murugan Engineering Company (SMEC) across Sriperumbudur, Irungattukottai, Chennai, Hosur, and beyond.",
  alternates: {
    canonical: "/clients",
  },
  openGraph: {
    title: `Valuable Clients | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Directory of industrial clients listed in Sri Murugan Engineering Company's official brochure.",
    url: "/clients",
  },
};

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Valuable Clients"
        title="Trusted Across Industrial & Manufacturing Sectors"
        description="Companies and industrial locations featured in Sri Murugan Engineering Company's official brochure."
        breadcrumbLabel="Clients"
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ClientsDirectoryClient />
        </div>
      </section>

      <ProjectEnquiryCta />
    </>
  );
}
