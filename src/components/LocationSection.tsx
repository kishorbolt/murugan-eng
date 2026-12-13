import React from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { Reveal } from "@/components/MotionProvider";
import { SectionHeading } from "@/components/SectionHeading";

const LOCATION_COMPANY_NAME = "SRI MURUGAN ENGINEERING COMPANY";

const LOCATION_ADDRESS_LINES = [
  "VGP Ramanujar Town,",
  "Plot No. 74, Road, Part-1,",
  "Nenmeli, Vadamangalam,",
  "Sriperumbudur,",
  "Tamil Nadu - 602108, India.",
] as const;

const LOCATION_MAPS_URL = "https://share.google/x1rOvdKCaOl7Q0BX5";

const LOCATION_EMBED_URL =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(
    "SRI MURUGAN ENGINEERING COMPANY, VGP Ramanujar Town, Plot No. 74, Road, Part-1, Nenmeli, Vadamangalam, Sriperumbudur, Tamil Nadu 602108, India"
  ) +
  "&output=embed";

interface LocationSectionProps {
  heading?: string;
  subtitle?: string;
}

export function LocationSection({
  heading = "Visit Our Location",
  subtitle = "Find Sri Murugan Engineering Company and connect with our team.",
}: LocationSectionProps) {
  return (
    <section
      aria-labelledby="smec-location-heading"
      className="w-full border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Location Map"
              title={heading}
              description={subtitle}
            />
            <a
              href={LOCATION_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#F28C00] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#D97B00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F4B]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(11,31,75,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Address Card Panel */}
              <div className="flex flex-col justify-between border-b border-slate-200 bg-[#F4F6F9]/70 p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F4B] text-[#F28C00] shadow-xs">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3
                    id="smec-location-heading"
                    className="mt-5 font-heading text-lg font-bold tracking-tight text-[#0B1F4B]"
                  >
                    {LOCATION_COMPANY_NAME}
                  </h3>

                  <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-[#182333]">
                    {LOCATION_ADDRESS_LINES.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </address>
                </div>

                <div className="mt-8 border-t border-slate-200 pt-6">
                  <a
                    href={LOCATION_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F4B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123D82] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00]"
                  >
                    <MapPin className="h-4 w-4 text-[#F28C00]" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Large Responsive Google Maps Embed */}
              <div className="relative h-[320px] w-full bg-slate-100 sm:h-[400px] lg:col-span-8 lg:h-[460px]">
                <iframe
                  src={LOCATION_EMBED_URL}
                  title="Google Maps location for Sri Murugan Engineering Company, VGP Ramanujar Town, Sriperumbudur, Tamil Nadu"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
