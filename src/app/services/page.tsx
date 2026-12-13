import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionProvider";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { getWhatsAppUrl, servicesData, siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SMEC's industrial services: Heavy Steel Fabrication, Steel Erection, Engineering Services, Construction, and Industrial Contracts.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Heavy Steel Fabrication, Steel Erection, Engineering Services, Construction, and Industrial Contracts delivered by Sri Murugan Engineering Company.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Specialized Industrial Fabrication, Erection & Construction Services"
        description="Structured engineering and contracting capabilities tailored for manufacturing plants, industrial sheds, commercial facilities, and infrastructure works."
        breadcrumbLabel="Services"
      />

      {/* Quick Anchor Jump Bar */}
      <div className="border-b border-slate-200 bg-[#F4F6F9]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-4 sm:px-6">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Jump to:
          </span>
          {servicesData.map((service) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1F4B] transition-colors hover:border-[#F28C00] hover:bg-[#0B1F4B] hover:text-white"
            >
              {service.title}
            </a>
          ))}
        </div>
      </div>

      {/* Individual Service Sections */}
      <div className="divide-y divide-slate-200 bg-white">
        {servicesData.map((service, index) => {
          const isReversed = index % 2 === 1;
          const whatsappServiceMsg = `Hello Sri Murugan Engineering Company, I would like to enquire about your ${service.title} services.`;

          return (
            <section
              key={service.id}
              id={service.slug}
              className={`scroll-mt-24 py-16 sm:py-24 ${
                isReversed ? "bg-[#F4F6F9]" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <Reveal
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 shadow-lg">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F28C00]">
                      <span className="h-0.5 w-7 bg-[#F28C00]" aria-hidden="true" />
                      <span>Service 0{index + 1}</span>
                    </div>

                    <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-semibold text-[#123D82]">
                      {service.tagline}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0B1F4B]">
                          Key Activities
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {service.activities.map((activity) => (
                            <li
                              key={activity}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]"
                                aria-hidden="true"
                              />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#0B1F4B]">
                          Execution Focus
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-slate-700">
                          {service.deliverables.map((deliverable) => (
                            <li
                              key={deliverable}
                              className="flex items-start gap-2"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#123D82]"
                                aria-hidden="true"
                              />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          service.title
                        )}#enquiry-form`}
                        className="inline-flex items-center gap-2 rounded-md bg-[#0B1F4B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D82]"
                      >
                        <span>Enquire for {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={getWhatsAppUrl(whatsappServiceMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1F4B] transition-colors hover:border-[#1E8E3E] hover:text-[#1E8E3E]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#1E8E3E]" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ProjectEnquiryCta />
    </>
  );
}
