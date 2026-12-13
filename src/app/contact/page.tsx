import type { Metadata } from "next";
import React, { Suspense } from "react";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormClient } from "@/components/ContactFormClient";
import { LocationSection } from "@/components/LocationSection";
import { getWhatsAppUrl, siteConfig } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sri Murugan Engineering Company (SMEC) in Sriperumbudur for heavy steel fabrication, steel erection, engineering, construction, and industrial contract enquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact Us | ${siteConfig.companyName} (${siteConfig.brandName})`,
    description:
      "Get in touch with Sri Murugan Engineering Company via WhatsApp (+91 90422 95427), email, or project enquiry form.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact SMEC"
        title="Connect With Our Engineering & Contracting Team"
        description="Reach out for heavy steel fabrication, structural steel erection, civil construction, or industrial contract enquiries."
        breadcrumbLabel="Contact"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Verified Company Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F28C00]">
                  <span className="h-0.5 w-6 bg-[#F28C00]" aria-hidden="true" />
                  <span>Corporate Details</span>
                </div>
                <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B1F4B]">
                  {siteConfig.companyName}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  Brand Name: {siteConfig.brandName} &bull; GSTIN:{" "}
                  {siteConfig.gstin}
                </p>

                <div className="mt-7 space-y-6">
                  {/* WhatsApp & Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        WhatsApp &amp; Phone
                      </p>
                      <a
                        href={siteConfig.primaryPhoneHref}
                        className="mt-1 block font-heading text-base font-bold text-[#0B1F4B] hover:text-[#F28C00]"
                      >
                        {siteConfig.whatsapp.display} (Primary WhatsApp)
                      </a>
                      <a
                        href={siteConfig.secondaryPhoneHref}
                        className="mt-0.5 block text-sm text-slate-600 hover:text-[#F28C00]"
                      >
                        {siteConfig.secondaryPhoneDisplay}
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-2 rounded-md bg-[#1E8E3E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#177833]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Business Emails */}
                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Business Emails
                      </p>
                      <div className="mt-1 space-y-1">
                        {siteConfig.emails.map((email) => (
                          <a
                            key={email}
                            href={`mailto:${email}`}
                            className="block text-sm font-semibold text-[#123D82] hover:text-[#F28C00]"
                          >
                            {email}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Address & Google Maps */}
                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F4B] text-[#F28C00]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Office Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-700">
                        {siteConfig.address.full}
                      </p>
                      <a
                        href={siteConfig.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#0B1F4B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#123D82]"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services Covered Box */}
              <div className="rounded-2xl border border-[#0B1F4B]/15 bg-[#0B1F4B] p-6 text-white shadow-sm">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#F28C00]" aria-hidden="true" />
                  <h3 className="font-heading text-base font-bold">
                    Enquiry Scope Covered
                  </h3>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-200 sm:grid-cols-2 lg:grid-cols-1">
                  {siteConfig.coreServicesList.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F28C00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
                    Loading enquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Location Section */}
      <LocationSection
        heading="Find Our Location"
        subtitle="Visit Sri Murugan Engineering Company."
      />
    </>
  );
}
