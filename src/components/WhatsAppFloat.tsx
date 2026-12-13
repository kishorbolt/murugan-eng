"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/company";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Sri Murugan Engineering Company on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1E8E3E] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(11,31,75,0.28)] ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-[#177833] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F28C00] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
