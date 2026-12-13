import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F4B] pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="bg-navy-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#123D82]/40 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-300"
        >
          <Link href="/" className="hover:text-[#F28C00] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F28C00]">
            <span className="h-0.5 w-8 bg-[#F28C00]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
