import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Factory,
  Hammer,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { Reveal } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { LocationSection } from "@/components/LocationSection";
import {
  clientsData,
  getWhatsAppUrl,
  industriesServed,
  projectsPortfolioVisuals,
  servicesData,
  siteConfig,
  whyChooseSmec,
} from "@/data/company";

const serviceIcons = [Factory, HardHat, Compass, Building2, Hammer];

export default function HomePage() {
  const featuredClients = clientsData.slice(0, 12);
  const featuredProjects = projectsPortfolioVisuals.slice(0, 3);

  return (
    <>
      <HomeHero />

      {/* 1. Company Introduction */}
      <section
        id="company-overview"
        className="bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Corporate Profile"
                title="Trusted Engineering, Heavy Steel Fabrication & Industrial Construction"
                description="Sri Murugan Engineering Company (SMEC) is an industrial engineering and steel fabrication contractor based in Sriperumbudur, Kanchipuram District, serving manufacturing plants, commercial infrastructure, and industrial developments."
              />

              <p className="mt-5 text-base leading-relaxed text-slate-600">
                From shop-floor fabrication of heavy structural steel members to
                crane-assisted site erection, civil construction, and integrated
                work contracts, SMEC delivers disciplined execution anchored in
                quality workmanship and practical site engineering.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#123D82]">
                    Registered Identity
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B1F4B]">
                    {siteConfig.companyName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    GSTIN: {siteConfig.gstin}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#F4F6F9] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#123D82]">
                    Operations Base
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B1F4B]">
                    Sriperumbudur Industrial Belt
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Kanchipuram District, Tamil Nadu
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[#0B1F4B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00]"
                >
                  <span>About SMEC</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/clients"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123D82] hover:text-[#F28C00] transition-colors"
                >
                  <span>View Our Client Directory</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(11,31,75,0.16)]">
                  <Image
                    src="/images/industrial/heavy-steel-fabrication.jpg"
                    alt="Heavy structural steel beams and assemblies inside an industrial fabrication bay"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                {/* Official Logo Accent Card */}
                <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-sm">
                  <div className="flex h-14 w-[64px] shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white p-1">
                    <Image
                      src={siteConfig.logo.src}
                      alt={siteConfig.logo.alt}
                      width={siteConfig.logo.width}
                      height={siteConfig.logo.height}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-[#0B1F4B]">
                      {siteConfig.companyName}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Heavy Steel Fabrication &amp; Erection, Engineering,
                      Construction &amp; Contracts
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Core Services */}
      <section className="bg-[#F4F6F9] bg-industrial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Comprehensive Industrial Engineering & Steel Solutions"
              description="Structured capabilities spanning shop fabrication, heavy structural erection, civil construction, and turnkey contract execution."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#0B1F4B] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F4B] transition-colors hover:bg-[#0B1F4B] hover:text-white"
            >
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(11,31,75,0.12)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/65 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#F28C00] text-white shadow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-heading text-xl font-bold text-[#0B1F4B] group-hover:text-[#123D82] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <Link
                          href={`/services#${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D82] transition-colors group-hover:text-[#F28C00]"
                        >
                          <span>View Service Details</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Why Choose SMEC */}
      <section className="bg-[#0B1F4B] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why Choose SMEC"
            title="Built on Accountability, Precision & Industrial Focus"
            description="Every fabrication and construction engagement is managed with attention to structural accuracy, workplace safety, and dependable site coordination."
            light
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseSmec.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-xl border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#F28C00]/60 hover:bg-white/[0.07]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123D82] text-[#F28C00]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Industrial Portfolio References */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Project Portfolio"
              title="Representative Industrial Work Categories"
              description="Explore the structural steel, factory building, and industrial construction scopes executed across our service lines."
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123D82]"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-4 rounded-md border border-slate-200 bg-[#F4F6F9] px-4 py-2.5 text-xs text-slate-600">
            <strong className="font-semibold text-[#0B1F4B]">Note:</strong>{" "}
            Portfolio visuals below are illustrative industrial reference
            photographs representing SMEC&apos;s project categories until
            company-supplied site photography is published.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded bg-[#0B1F4B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-[#0B1F4B]">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-700">
                      {project.scopeHighlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#F28C00]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Industries & Capabilities */}
      <section className="bg-[#F4F6F9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                <Image
                  src="/images/industrial/structural-steel-framework.jpg"
                  alt="Clear-span painted structural steel roof trusses inside a modern industrial facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Industries & Capabilities"
                title="Supporting Industrial Growth Across Manufacturing Corridors"
                description="Our steel fabrication, erection, and civil works support facilities across automotive, electronics, heavy engineering, and logistics sectors."
              />

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {industriesServed.map((industry, idx) => (
                  <Reveal key={industry.name} delay={idx * 0.06}>
                    <div className="h-full rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
                      <div className="flex items-center gap-2.5">
                        <Wrench
                          className="h-4 w-4 shrink-0 text-[#F28C00]"
                          aria-hidden="true"
                        />
                        <h3 className="font-heading text-base font-bold text-[#0B1F4B]">
                          {industry.name}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {industry.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Client Showcase */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Valuable Clients"
              title="Trusted by Leading Industrial & Manufacturing Companies"
              description="A selection of valued clients from our official company profile across Tamil Nadu and neighboring industrial regions."
            />
            <Link
              href="/clients"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#123D82] bg-white px-5 py-2.5 text-sm font-semibold text-[#123D82] transition-colors hover:bg-[#123D82] hover:text-white"
            >
              <span>View All Clients ({clientsData.length})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredClients.map((client, idx) => (
              <Reveal key={client.id} delay={idx * 0.03}>
                <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-[#F4F6F9] p-4 transition-colors hover:border-[#123D82]/40 hover:bg-white">
                  <p className="font-heading text-sm font-bold leading-snug text-[#0B1F4B]">
                    {client.name}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#123D82]">
                    <MapPin className="h-3.5 w-3.5 text-[#F28C00]" aria-hidden="true" />
                    <span>{client.location}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Project Enquiry CTA */}
      <ProjectEnquiryCta />

      {/* 8. Contact Information Strip */}
      <section className="bg-[#F4F6F9] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1F4B]">
                Office Location
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {siteConfig.address.full}
              </p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D82] hover:text-[#F28C00]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1F4B]">
                Phone &amp; WhatsApp
              </h3>
              <div className="mt-2 space-y-1.5 text-sm text-slate-600">
                <a
                  href={siteConfig.primaryPhoneHref}
                  className="block font-semibold text-[#0B1F4B] hover:text-[#F28C00]"
                >
                  {siteConfig.whatsapp.display} (Primary / WhatsApp)
                </a>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  className="block hover:text-[#F28C00]"
                >
                  {siteConfig.secondaryPhoneDisplay}
                </a>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E8E3E] hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1F4B]">
                Business Emails
              </h3>
              <div className="mt-2 space-y-1.5 text-sm text-slate-600">
                {siteConfig.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block font-medium text-[#0B1F4B] hover:text-[#F28C00]"
                  >
                    {email}
                  </a>
                ))}
              </div>
              <Link
                href="/contact#enquiry-form"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D82] hover:text-[#F28C00]"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Official Company Location */}
      <LocationSection />
    </>
  );
}
