import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Phone,
  ExternalLink,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import {
  getWhatsAppUrl,
  navigationLinks,
  servicesData,
  siteConfig,
} from "@/data/company";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F4B] text-white border-t-4 border-[#F28C00]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Company Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00]"
            >
              <div className="flex h-14 w-[66px] shrink-0 items-center justify-center rounded-md bg-white p-1.5 shadow-sm">
                <Image
                  src={siteConfig.logo.src}
                  alt={siteConfig.logo.alt}
                  width={siteConfig.logo.width}
                  height={siteConfig.logo.height}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-heading text-lg font-bold tracking-tight text-white">
                  {siteConfig.brandName}
                </p>
                <p className="text-xs font-medium text-slate-300">
                  {siteConfig.companyName}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-300">
              Delivering engineering, heavy steel fabrication, erection and
              construction solutions with a commitment to quality and precision.
            </p>

            <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
              <span className="text-[#F28C00] font-semibold">GSTIN:</span>
              <span>{siteConfig.gstin}</span>
            </div>

            <div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#F28C00] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#D97B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <div className="mt-2 h-0.5 w-10 bg-[#F28C00]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-[#F28C00] focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Core Services
            </h2>
            <div className="mt-2 h-0.5 w-10 bg-[#F28C00]" />
            <ul className="mt-5 space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-slate-300 transition-colors hover:text-[#F28C00] focus-visible:outline-none focus-visible:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <div className="mt-2 h-0.5 w-10 bg-[#F28C00]" />

            <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]"
                  aria-hidden="true"
                />
                <div>
                  <p className="leading-relaxed">{siteConfig.address.full}</p>
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#F28C00] hover:underline"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <a
                    href={siteConfig.primaryPhoneHref}
                    className="block font-medium text-white hover:text-[#F28C00] transition-colors"
                  >
                    {siteConfig.whatsapp.display} (WhatsApp / Primary)
                  </a>
                  <a
                    href={siteConfig.secondaryPhoneHref}
                    className="block text-slate-300 hover:text-[#F28C00] transition-colors"
                  >
                    {siteConfig.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C00]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block hover:text-[#F28C00] transition-colors break-all"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName} ({siteConfig.brandName}
            ). All rights reserved.
          </p>
          <p>
            Heavy Steel Fabrication &amp; Erection &bull; Engineering &bull;
            Construction &bull; Contracts
          </p>
        </div>
      </div>
    </footer>
  );
}
