"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/navigation";

export function ServicesSection() {
  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const state1Ref = useRef<HTMLDivElement>(null);
  const state2Ref = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = desktopSectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Desktop / Laptop (>= 768px): preserve exact pinned 100vh choreography
    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2400",
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      if (state1Ref.current) {
        tl.fromTo(
          state1Ref.current,
          { opacity: 0, y: 36, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.14,
            ease: "power2.out",
          },
          0
        ).to(
          state1Ref.current,
          {
            opacity: 0,
            y: -28,
            scale: 0.98,
            duration: 0.14,
            ease: "power2.in",
          },
          0.74
        );
      }

      const total = CORE_SERVICES.length;
      const step = 0.7 / total;
      const halfDur = Math.min(0.09, step * 0.88);

      CORE_SERVICES.forEach((_, idx) => {
        const card = cardRefs.current[idx];
        if (!card) return;
        const startAt = 0.03 + idx * step;

        tl.fromTo(
          card,
          { yPercent: 85, opacity: 0, scale: 0.94 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: halfDur,
            ease: "power2.out",
          },
          startAt
        ).to(
          card,
          {
            yPercent: -95,
            opacity: 0,
            scale: 0.96,
            duration: halfDur,
            ease: "power2.in",
          },
          startAt + halfDur
        );
      });

      if (state2Ref.current) {
        tl.fromTo(
          state2Ref.current,
          { opacity: 0, y: 32, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.16,
            ease: "power2.out",
          },
          0.84
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="services" className="relative bg-[#111215] text-white">
      {/* MOBILE UI (< 768px): Un-pinned, Smooth Vertical Scroll + Horizontal Touch-Swipe Cards */}
      <div className="py-20 md:hidden">
        <div className="px-5">
          <div className="mb-3 flex items-center gap-3">
            <span className="bg-gold-metallic h-5 w-[2px]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e0b95a]">
              02 / Our Services
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-sans)] text-3xl font-medium leading-[1.1] tracking-tight text-white">
            Seven services.
            <span className="text-gold-metallic mt-0.5 block font-[family-name:var(--font-serif)] italic font-semibold tracking-normal">
              Concept to execution.
            </span>
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-[#c7c4bc]">
            Swipe horizontally to explore the complete event journey—from first
            creative concept to final execution.
          </p>
        </div>

        {/* Smooth Snap-Scroll Horizontal Rail */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CORE_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="w-[74vw] max-w-[290px] shrink-0 snap-center"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#18191d]">
                <img
                  src={service.image}
                  alt={service.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111215] via-transparent to-black/20"
                />
                <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#111215]/75 px-3 py-1 backdrop-blur-md">
                  <span className="font-mono text-[10px] font-bold text-[#edd37e]">
                    {service.number}
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {service.label}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e0b95a]">
                    {service.tagline}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#c7c4bc]">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between px-5">
          <a
            href="#events"
            className="bg-gold-metallic inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-[#111215]"
          >
            <span>Explore Atmospheres</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Swipe &rarr;
          </span>
        </div>
      </div>

      {/* DESKTOP / LAPTOP UI (>= 768px): Pinned 100vh GSAP Stage */}
      <div
        ref={desktopSectionRef}
        className="relative hidden h-screen w-full overflow-hidden md:block"
      >
        <div ref={stageRef} className="relative h-full w-full">
          {/* Top Minimal Eyebrow */}
          <div className="pointer-events-none absolute inset-x-0 top-24 z-20 flex justify-center px-6">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#e0b95a]/85">
              02 / Our Services
            </span>
          </div>

          {/* Center Headline State 1 */}
          <div
            ref={state1Ref}
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-6 text-center"
          >
            <h2 className="font-[family-name:var(--font-sans)] text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-white/90 sm:text-5xl lg:text-[3.5rem]">
              Seven services.
              <span className="text-gold-metallic mt-1 block font-[family-name:var(--font-serif)] italic font-semibold tracking-normal">
                From concept to execution.
              </span>
            </h2>
          </div>

          {/* Center Headline State 2 (Closing CTA) */}
          <div
            ref={state2Ref}
            className="absolute left-1/2 top-1/2 z-20 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-6 text-center opacity-0"
          >
            <h2 className="font-[family-name:var(--font-sans)] text-3xl font-medium leading-[1.14] tracking-[-0.025em] text-white sm:text-5xl">
              Bringing clarity to your
              <span className="text-gold-metallic block font-[family-name:var(--font-serif)] italic font-semibold">
                next celebration?
              </span>
            </h2>

            <div className="mt-8 flex justify-center">
              <a
                href="#events"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#e0b95a]/45 bg-white/10 px-6 py-3 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#edd37e] hover:bg-[#e0b95a] hover:text-[#111215]"
              >
                <span>Explore Event Atmospheres</span>
                <ArrowUpRight className="h-4 w-4 text-[#edd37e] transition-colors group-hover:text-[#111215]" />
              </a>
            </div>
          </div>

          {/* Flanking Scroll-Driven Portrait Cards */}
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {CORE_SERVICES.map((service, idx) => {
              const isRight = idx % 2 === 0;
              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 w-[clamp(220px,22vw,320px)] aspect-[3/4] opacity-0 ${
                    isRight
                      ? "right-[8.5vw]"
                      : "left-[8.5vw]"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[28px] bg-[#111215]">
                    <img
                      src={service.image}
                      alt={service.label}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />

                    {/* Feathered Edge Frame melting into #111215 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[28px]"
                      style={{
                        boxShadow:
                          "0 0 24px 10px #111215, inset 0 0 58px 30px #111215, inset 0 0 28px 14px #111215, inset 0 0 12px 6px #111215",
                      }}
                    />

                    {/* Centered Frosted Glass Badge */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#111215]/75 px-5 py-2 text-center backdrop-blur-md shadow-lg">
                      <span className="text-xs font-bold tracking-wide text-[#edd37e]">
                        {service.number}
                      </span>
                      <span className="mx-2 text-white/35">&bull;</span>
                      <span className="text-xs font-semibold tracking-wide text-white">
                        {service.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom 2px Metallic Gold Progress Track */}
          <div className="absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/10">
            <div
              ref={progressRef}
              className="bg-gold-metallic h-full w-full origin-left scale-x-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
