"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import {
  portfolioCategories,
  projectsPortfolioVisuals,
} from "@/data/company";

export function ProjectsPortfolioClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? projectsPortfolioVisuals
      : projectsPortfolioVisuals.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div>
      {/* Illustrative Portfolio Disclaimer */}
      <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#123D82]/20 bg-[#F4F6F9] p-4 text-sm text-slate-700">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[#123D82]"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-[#0B1F4B]">
            Portfolio Visual Notice:
          </strong>{" "}
          The photographs presented below are illustrative industrial reference
          visuals representing SMEC&apos;s project categories until official
          company-supplied project photography is published. Please contact us
          directly for project capability discussions or references.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter project categories"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {portfolioCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] ${
                active
                  ? "bg-[#0B1F4B] text-white shadow-sm"
                  : "border border-slate-300 bg-white text-[#182333] hover:border-[#123D82] hover:bg-[#F4F6F9]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-[#0B1F4B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {project.category}
                </span>
                <span className="absolute bottom-2.5 right-2.5 rounded bg-black/65 px-2 py-0.5 text-[10px] font-medium text-slate-100">
                  Illustrative Reference
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-heading text-xl font-bold text-[#0B1F4B]">
                  {project.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                  {project.scopeHighlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#F28C00]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      project.category
                    )}#enquiry-form`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D82] hover:text-[#F28C00]"
                  >
                    <span>Discuss Similar Scope</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
