"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SIGNATURE_EXPERIENCES, type SignatureExperience } from "@/data/navigation";

export function SignatureExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 992px)", () => {
        if (col1Ref.current) {
          gsap.fromTo(
            col1Ref.current,
            { y: 40 },
            {
              y: 110,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }

        if (col2Ref.current) {
          gsap.fromTo(
            col2Ref.current,
            { y: -30 },
            {
              y: -155,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const col1Cards = [SIGNATURE_EXPERIENCES[0], SIGNATURE_EXPERIENCES[3]];
  const col2Cards = [SIGNATURE_EXPERIENCES[1], SIGNATURE_EXPERIENCES[4]];
  const col3Cards = [SIGNATURE_EXPERIENCES[2], SIGNATURE_EXPERIENCES[5]];

  const renderCard = (item: SignatureExperience) => (
    <a
      key={item.id}
      href="#gallery"
      className="group relative block aspect-[360/441] w-full overflow-hidden rounded-[4px] bg-[#111215] transition-all duration-[1200ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] hover:z-20 hover:scale-[1.09] hover:shadow-[0_28px_60px_rgba(17,18,21,0.28)]"
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] group-hover:scale-105"
      />

      {/* Scrim deepening on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/28 transition-colors duration-[1200ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] group-hover:bg-black/48"
      />

      {/* Top Serif Title */}
      <h3 className="absolute inset-x-4 top-14 text-center font-[family-name:var(--font-serif)] text-3xl uppercase leading-[0.9] tracking-wide text-white transition-all duration-[1200ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] group-hover:top-11 sm:text-4xl lg:text-[2.65rem]">
        {item.title}
      </h3>

      {/* Center Hidden Explore Link */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center opacity-0 transition-opacity duration-[900ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] group-hover:opacity-100">
        <span className="text-sm font-medium tracking-widest uppercase text-[#edd37e]">
          Explore
        </span>
        <span className="mt-2 h-px w-1/4 bg-[#e0b95a]" />
      </div>

      {/* Bottom Caption */}
      <p className="absolute inset-x-6 bottom-9 text-center text-xs font-medium tracking-wide text-white/90 transition-all duration-[1200ms] ease-[cubic-bezier(0.19,0.91,0.36,0.99)] group-hover:bottom-7 sm:text-sm">
        {item.caption}
      </p>
    </a>
  );

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pb-28 pt-20 text-[#111215] sm:pt-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#cdad46]">
              Curated Atmospheres
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-5xl uppercase leading-[0.86] tracking-tight text-[#111215] sm:text-7xl">
              Choose
              <br />
              your setting
            </h2>
          </div>

          <div className="relative max-w-sm lg:pt-2">
            {/* Subtle Gold Dashed Decorative Path */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 90"
              fill="none"
              className="pointer-events-none -mb-6 ml-auto hidden h-20 w-56 opacity-60 lg:block"
            >
              <path
                d="M10 10 C 90 5, 160 70, 250 55"
                stroke="#cdad46"
                strokeWidth="1.25"
                strokeDasharray="5 5"
              />
            </svg>

            <p className="text-[15px] leading-relaxed text-[#111215]/75">
              Every celebration has a story. Explore how TISSORA CONCEPTS brings
              luxury weddings, destination celebrations, social parties, and
              corporate gatherings to life.
            </p>

            <div className="mt-6">
              <a href="#contact" className="dot-swap-cta">
                <span className="dot-left" aria-hidden="true" />
                <span>Schedule a Consultation</span>
                <span className="dot-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Staggered Parallax Grid */}
        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-28 lg:grid-cols-3 lg:gap-10">
          <div ref={col1Ref} className="flex flex-col gap-8 lg:gap-10">
            {col1Cards.map(renderCard)}
          </div>
          <div
            ref={col2Ref}
            className="flex flex-col gap-8 lg:-mt-16 lg:gap-10"
          >
            {col2Cards.map(renderCard)}
          </div>
          <div className="flex flex-col gap-8 lg:gap-10">
            {col3Cards.map(renderCard)}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Fade into #111215 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#111215]"
      />
    </section>
  );
}
