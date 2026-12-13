"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Info, X } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/company";

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const activeItem =
    activeIndex !== null && filteredItems[activeIndex]
      ? filteredItems[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, filteredItems.length]);

  return (
    <div>
      {/* Illustrative Notice */}
      <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#123D82]/20 bg-[#F4F6F9] p-4 text-sm text-slate-700">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[#123D82]"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-[#0B1F4B]">
            Gallery Reference Notice:
          </strong>{" "}
          Images in this gallery illustrate SMEC&apos;s fabrication, structural
          steel, factory building, erection, and engineering work categories.
          Click any image to open the full-resolution lightbox viewer.
        </p>
      </div>

      {/* Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter gallery categories"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {galleryCategories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveIndex(null);
              }}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00] ${
                isActive
                  ? "bg-[#0B1F4B] text-white shadow-sm"
                  : "border border-slate-300 bg-white text-[#182333] hover:border-[#123D82] hover:bg-[#F4F6F9]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C00]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-[#0B1F4B]/0 transition-colors duration-300 group-hover:bg-[#0B1F4B]/30"
                  aria-hidden="true"
                />
                <span className="absolute left-3 top-3 rounded bg-[#0B1F4B]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {item.category}
                </span>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-[#0B1F4B] opacity-0 shadow transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="p-4">
                <h2 className="font-heading text-base font-bold text-[#0B1F4B]">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F4B]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-[#0B1F4B] text-white shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F28C00]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-300">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white hover:bg-[#F28C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Image Area */}
              <div className="relative aspect-[16/9] w-full bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + filteredItems.length) %
                            filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B1F4B]/80 p-2.5 text-white shadow-lg transition-colors hover:bg-[#F28C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B1F4B]/80 p-2.5 text-white shadow-lg transition-colors hover:bg-[#F28C00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="border-t border-white/15 bg-[#0B1F4B] px-4 py-3 text-xs text-slate-300 sm:px-6 sm:text-sm">
                {activeItem.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
