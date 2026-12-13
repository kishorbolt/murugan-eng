import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/data/company";

interface ProjectEnquiryCtaProps {
  title?: string;
  description?: string;
}

export function ProjectEnquiryCta({
  title = "Planning an Industrial Steel or Construction Project?",
  description = "Connect with Sri Murugan Engineering Company (SMEC) to discuss heavy steel fabrication, structural erection, engineering, or industrial contract requirements.",
}: ProjectEnquiryCtaProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F4B] py-16 text-white sm:py-20">
      <div className="bg-navy-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#123D82]/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-white/15 bg-white/[0.04] p-7 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F28C00]">
              <span className="h-0.5 w-6 bg-[#F28C00]" aria-hidden="true" />
              <span>Project Enquiry</span>
            </div>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:shrink-0">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C00] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Request Project Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00]"
            >
              <MessageCircle className="h-4 w-4 text-[#F28C00]" aria-hidden="true" />
              <span>WhatsApp: {siteConfig.whatsapp.display}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-3.5 w-3.5 text-[#F28C00]" aria-hidden="true" />
            Primary: {siteConfig.whatsapp.display} / Alt: {siteConfig.secondaryPhoneDisplay}
          </span>
          <span>Email: {siteConfig.emails[0]}</span>
          <span>Location: {siteConfig.address.locality}</span>
        </div>
      </div>
    </section>
  );
}
