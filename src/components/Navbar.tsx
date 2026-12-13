"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, navigationLinks, siteConfig } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuState, setMobileMenuState] = useState<{
    open: boolean;
    pathname: string;
  }>({ open: false, pathname });
  const mobileOpen =
    mobileMenuState.open && mobileMenuState.pathname === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuState((prev) => ({ ...prev, open: false }));
      }
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/97 backdrop-blur-md shadow-[0_6px_28px_rgba(11,31,75,0.1)] border-b border-slate-200/80"
          : "bg-gradient-to-b from-[#0B1F4B]/85 via-[#0B1F4B]/55 to-transparent"
      }`}
    >
      {/* Top corporate utility bar on desktop when not scrolled */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          scrolled
            ? "border-slate-100 bg-[#0B1F4B] text-white"
            : "border-white/15 bg-transparent text-slate-200"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-5">
            <span className="font-medium tracking-wide text-slate-200">
              {siteConfig.companyName} ({siteConfig.brandName})
            </span>
            <span className="text-white/30">|</span>
            <span className="text-slate-300">GSTIN: {siteConfig.gstin}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.emails[0]}`}
              className="hover:text-[#F28C00] transition-colors"
            >
              {siteConfig.emails[0]}
            </a>
            <span className="text-white/30">|</span>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#F28C00] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#F28C00]" aria-hidden="true" />
              <span>WhatsApp: {siteConfig.whatsapp.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:py-3.5"
      >
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] rounded-md"
        >
          <div className="flex h-11 w-[52px] shrink-0 items-center justify-center rounded-md bg-white p-1 shadow-sm ring-1 ring-slate-200/80 transition-transform duration-200 group-hover:scale-[1.02]">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              priority
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`font-heading text-sm font-bold tracking-tight sm:text-base transition-colors ${
                scrolled ? "text-[#0B1F4B]" : "text-white"
              }`}
            >
              {siteConfig.brandName}
            </span>
            <span
              className={`hidden sm:block text-[11px] font-medium tracking-wide transition-colors ${
                scrolled ? "text-slate-600" : "text-slate-200"
              }`}
            >
              Sri Murugan Engineering Company
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navigationLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-2 text-sm font-semibold transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] ${
                  isActive
                    ? scrolled
                      ? "text-[#123D82]"
                      : "text-[#F28C00]"
                    : scrolled
                      ? "text-[#182333] hover:text-[#123D82]"
                      : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-x-3 bottom-0.5 h-0.5 rounded-full ${
                      scrolled ? "bg-[#F28C00]" : "bg-[#F28C00]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact#enquiry-form"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#F28C00] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#D97B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] focus-visible:ring-offset-2"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileMenuState({
                open: !mobileOpen,
                pathname,
              })
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] ${
              scrolled
                ? "text-[#0B1F4B] hover:bg-slate-100"
                : "text-white hover:bg-white/15"
            }`}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-200 bg-white shadow-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {navigationLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-md px-3.5 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#0B1F4B] text-white"
                        : "text-[#182333] hover:bg-[#F4F6F9]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#F28C00]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#D97B00]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0B1F4B] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F4B] hover:bg-[#F4F6F9]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
