"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/navigation";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Weddings",
  "Corporate",
  "Hospitality",
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const topRowItems = GALLERY_ITEMS.slice(0, 4);
  const bottomRowItems = GALLERY_ITEMS.slice(4, 8);

  const activeItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  const stepLightbox = useCallback(
    (dir: -1 | 1) => {
      if (lightboxIndex === null || filtered.length === 0) return;
      setLightboxIndex(
        (lightboxIndex + dir + filtered.length) % filtered.length
      );
    },
    [lightboxIndex, filtered.length]
  );

  useEffect(() => {
    if (activeCategory !== "All") return;
    const section = sectionRef.current;
    const topRow = topRowRef.current;
    const bottomRow = bottomRowRef.current;
    if (!section || !topRow || !bottomRow) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Opposing horizontal scroll scrub only on desktop/tablet (>= 768px) to avoid mobile repaint jank
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        topRow,
        { xPercent: 0 },
        {
          xPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        bottomRow,
        { xPercent: -14 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    });

    return () => mm.revert();
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, stepLightbox]);

  const renderCard = (item: GalleryItem, idx: number, wide = false) => (
    <article
      key={item.id}
      className={`group shrink-0 ${
        wide
          ? "w-full"
          : "w-[300px] sm:w-[370px] lg:w-[430px]"
      }`}
    >
      <button
        type="button"
        onClick={() => setLightboxIndex(idx)}
        className="relative block aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/10 bg-[#18191d] focus:outline-none"
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#111215]/75 text-[#edd37e] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>

      <div className="mt-3 flex items-baseline justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-[11px] text-[#cdad46]">
            {item.index}
          </span>
          <h3 className="text-sm font-medium tracking-tight text-white transition-colors group-hover:text-[#edd37e]">
            {item.title}
          </h3>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
          {item.location}
        </span>
      </div>
    </article>
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#111215] py-24 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3.5">
              <span className="bg-gold-metallic h-6 w-[2px]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                03 / Our Portfolio
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-6xl">
              Selected{" "}
              <span className="text-gold-metallic italic font-semibold">
                Celebrations
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                    active
                      ? "border-[#e0b95a] bg-[#e0b95a]/15 text-[#edd37e]"
                      : "border-white/12 text-white/65 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Opposing-Track Scroll Parallax Rows (when All) or Clean 3-Column Grid (when Filtered) */}
      {activeCategory === "All" ? (
        <div className="mt-12 space-y-10">
          <div
            ref={topRowRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:snap-none md:overflow-visible md:gap-6 md:pl-12 md:pr-0 md:will-change-transform"
          >
            {topRowItems.map((item, idx) => renderCard(item, idx))}
          </div>

          <div
            ref={bottomRowRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:snap-none md:overflow-visible md:gap-6 md:pl-12 md:pr-0 md:will-change-transform"
          >
            {bottomRowItems.map((item, idx) => renderCard(item, idx + 4))}
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {filtered.map((item, idx) => renderCard(item, idx, true))}
        </div>
      )}

      {/* Minimalist Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-6 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery preview"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#edd37e] hover:text-[#edd37e]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label="Previous image"
              className="absolute left-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#edd37e] hover:text-[#edd37e] sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[84vh] max-w-4xl overflow-hidden rounded-lg border border-white/15 bg-[#111215]"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e0b95a]">
                    {activeItem.category} &bull; {activeItem.location}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {activeItem.title}
                  </p>
                </div>
                <span className="font-mono text-xs text-white/50">
                  {String((lightboxIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label="Next image"
              className="absolute right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#edd37e] hover:text-[#edd37e] sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
