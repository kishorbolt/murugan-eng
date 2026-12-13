"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, PhoneCall } from "lucide-react";
import { ParallaxHeroMedia } from "@/components/MotionProvider";
import { siteConfig } from "@/data/company";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#0B1F4B] pt-24 pb-16 text-white sm:pt-28 lg:min-h-screen">
      {/* Parallax Background Image */}
      <ParallaxHeroMedia className="absolute inset-0">
        <Image
          src="/images/industrial/hero-steel-erection.jpg"
          alt="Heavy structural steel erection at an industrial construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
      </ParallaxHeroMedia>

      {/* Deep Navy Gradient Overlay for Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B1F4B]/95 via-[#0B1F4B]/80 to-[#0B1F4B]/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B] via-transparent to-[#0B1F4B]/40"
        aria-hidden="true"
      />
      <div className="bg-navy-grid absolute inset-0 opacity-60" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#F28C00]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
              {siteConfig.companyName} ({siteConfig.brandName})
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          >
            {siteConfig.heroHeading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:text-xl"
          >
            {siteConfig.heroSubheading}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C00] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#D97B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] sm:text-base"
            >
              <PhoneCall className="h-4 w-4 text-[#F28C00]" aria-hidden="true" />
              <span>Contact Us</span>
            </Link>
          </motion.div>

          {/* Core Discipline Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-2 gap-3 border-t border-white/15 pt-7 sm:grid-cols-4"
          >
            {siteConfig.coreServicesList.map((service) => (
              <div
                key={service}
                className="border-l-2 border-[#F28C00] pl-3 text-xs font-semibold tracking-wide text-slate-200 sm:text-sm"
              >
                {service}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#company-overview"
        aria-label="Scroll to company overview"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium uppercase tracking-widest text-slate-300 transition-colors hover:text-white md:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-[#F28C00]" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
