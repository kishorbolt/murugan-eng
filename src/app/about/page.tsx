import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HardHat,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectEnquiryCta } from "@/components/ProjectEnquiryCta";
import { siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sri Murugan Engineering Company (SMEC) — our heavy steel fabrication, structural erection, engineering, construction, and industrial contract capabilities in Sriperumbudur, Tamil Nadu.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Corporate overview, engineering and fabrication capabilities, execution approach, and quality & safety commitment of Sri Murugan Engineering Company (SMEC).",
    url: "/about",
  },
};

const capabilities = [
  {
    icon: Wrench,
    title: "Shop Fabrication & Assembly",
    description:
      "Fabrication of built-up beams, box columns, roof trusses, crane girders, platforms, and industrial steel components prepared for smooth site assembly.",
  },
  {
    icon: HardHat,
    title: "Structural Steel Erection",
    description:
      "Planned lifting, alignment, high-strength bolting, and cladding installation for industrial sheds, multi-bay factory halls, and plant structures.",
  },
  {
    icon: Compass,
    title: "Engineering Coordination",
    description:
      "Practical site measurement verification, anchor bolt checks, fabrication sequencing, and technical coordination with project consultants.",
  },
  {
    icon: ShieldCheck,
    title: "Civil & Contract Execution",
    description:
      "Industrial foundations, RCC pedestals, masonry enclosures, and structured execution under item-rate or package contracts.",
  },
];

const approachPillars = [
  {
    step: "01",
    title: "Scope Review & Site Verification",
    detail:
      "Careful review of structural drawings, civil site levels, and anchor layouts prior to shop fabrication.",
  },
  {
    step: "02",
    title: "Disciplined Fabrication & Preparation",
    detail:
      "Controlled cutting, fit-up, welding, dimensional checks, and protective primer coating before dispatch.",
  },
  {
    step: "03",
    title: "Sequenced Erection & Civil Integration",
    detail:
      "Coordinated material staging and crane-assisted erection aligned with ongoing civil and plant schedules.",
  },
  {
    step: "04",
    title: "Inspection & Project Handover",
    detail:
      "Joint site walkthroughs, torque/alignment checks, and responsive closure of punch-list items.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About SMEC"
        title="Engineering Precision. Dependable Execution."
        description="Sri Murugan Engineering Company (SMEC) delivers heavy steel fabrication, structural erection, engineering, construction, and industrial contract solutions from Sriperumbudur, Tamil Nadu."
        breadcrumbLabel="About Us"
      />

      {/* Company Introduction & Business Overview */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="mb-6 inline-flex items-center gap-4 rounded-xl border border-slate-200 bg-[#F4F6F9] px-4 py-3">
                <div className="flex h-12 w-[56px] shrink-0 items-center justify-center rounded-md bg-white p-1 shadow-xs">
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
                  <p className="text-xs text-slate-600">
                    GSTIN: {siteConfig.gstin}
                  </p>
                </div>
              </div>

              <SectionHeading
                eyebrow="Company Introduction"
                title="Dedicated to Industrial Steel & Construction Excellence"
              />

              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  Operating from Pattunoolchatram in Sriperumbudur Taluk,
                  Kanchipuram District,{" "}
                  <strong className="font-semibold text-[#0B1F4B]">
                    Sri Murugan Engineering Company (SMEC)
                  </strong>{" "}
                  focuses on core industrial infrastructure execution across
                  heavy steel fabrication and erection, engineering support,
                  construction, and industrial contracts.
                </p>
                <p>
                  Positioned within one of South India&apos;s major automotive
                  and manufacturing corridors, SMEC serves industrial clients
                  requiring dependable structural steel frameworks, factory
                  buildings, plant extensions, and civil construction packages.
                </p>
                <p>
                  Our work is centered on practical constructability, clean
                  workmanship, and transparent communication with client
                  engineering and procurement teams.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md sm:col-span-2">
                  <Image
                    src="/images/industrial/structural-engineering.jpg"
                    alt="Engineers reviewing structural fabrication blueprints at an industrial steel site"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                  <Image
                    src="/images/industrial/welding-fabrication.jpg"
                    alt="Industrial steel welder fabricating heavy structural steel beams"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                  <Image
                    src="/images/industrial/factory-shed-infrastructure.jpg"
                    alt="Modern industrial steel factory building exterior"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engineering & Fabrication Capabilities */}
      <section className="bg-[#F4F6F9] bg-industrial-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Capabilities"
            title="Engineering & Fabrication Capabilities"
            description="Four integrated service pillars designed to take industrial structures from technical coordination through fabrication, erection, and civil completion."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={idx * 0.06}>
                  <div className="flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0B1F4B]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Approach */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="Our Structured Project Approach"
            description="A clear four-stage workflow that keeps fabrication tolerances, civil readiness, and site erection aligned."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approachPillars.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-[#F4F6F9] p-6">
                  <span className="font-heading text-2xl font-bold text-[#F28C00]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#0B1F4B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Safety Commitment */}
      <section className="bg-[#0B1F4B] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Quality & Safety"
                title="Uncompromising Commitment to Site Safety & Workmanship"
                description="Industrial steel fabrication and elevated erection demand disciplined safety practices and consistent attention to structural detail."
                light
              />

              <ul className="mt-7 space-y-3.5 text-sm text-slate-200 sm:text-base">
                {[
                  "Mandatory personal protective equipment (PPE), harnesses, and safe access practices during elevated steel erection.",
                  "Careful dimensional verification of structural assemblies, bolt hole alignments, and weld joints prior to dispatch.",
                  "Organized rigging, crane load awareness, and clear site coordination in active factory environments.",
                  "Clean site housekeeping and adherence to client plant safety guidelines.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-[#F28C00]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F28C00] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D97B00]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 shadow-2xl">
                <Image
                  src="/images/industrial/steel-erection-site.jpg"
                  alt="Structural steel erectors wearing safety harnesses while aligning elevated portal frames"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ProjectEnquiryCta />
    </>
  );
}
