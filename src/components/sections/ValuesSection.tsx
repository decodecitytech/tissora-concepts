"use client";

import { motion } from "framer-motion";
import { BRAND_PROFILE, CORE_VALUES } from "@/data/navigation";

export function ValuesSection() {
  return (
    <section
      id="values"
      className="relative border-t border-white/10 bg-[#111215] py-24 text-white sm:py-32"
      style={{ overflowX: "clip" }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="bg-gold-metallic h-6 w-[2px]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#e0b95a]">
                Purpose &amp; Principles
              </span>
            </div>

            <h2 className="mt-7 font-[family-name:var(--font-serif)] text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-[4.25rem]">
              Where
              <span className="text-gold-metallic block italic font-semibold">
                Imagination
              </span>
              Meets Celebration.
            </h2>

            <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-10 bg-[#e0b95a]/60" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-white/50">
                {BRAND_PROFILE.name} &bull; {BRAND_PROFILE.experience} Experience
              </span>
            </div>
          </motion.div>

          {/* Right Flowing Swiss Typography Stack (No Boxed Cards) */}
          <div className="lg:col-span-7 lg:pl-6">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="border-t border-white/15 pb-14 pt-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#edd37e]">
                  Our Mission
                </span>
                <span className="font-mono text-[11px] text-white/35">01</span>
              </div>
              <p className="font-[family-name:var(--font-serif)] text-[1.55rem] font-normal leading-[1.34] tracking-[-0.01em] text-white/92 sm:text-[1.95rem]">
                {BRAND_PROFILE.mission}
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
              className="border-t border-white/15 pb-16 pt-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#edd37e]">
                  Our Vision
                </span>
                <span className="font-mono text-[11px] text-white/35">02</span>
              </div>
              <p className="font-[family-name:var(--font-serif)] text-[1.55rem] font-normal leading-[1.34] tracking-[-0.01em] text-white/92 sm:text-[1.95rem]">
                {BRAND_PROFILE.vision}
              </p>
            </motion.div>

            {/* Core Values — Minimalist Swiss Hairline Ledger */}
            <div className="border-t border-white/15 pt-8">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#edd37e]">
                  Core Values
                </span>
                <span className="font-mono text-[11px] text-white/35">
                  01 &ndash; 06
                </span>
              </div>

              <ul className="divide-y divide-white/10 border-b border-white/10">
                {CORE_VALUES.map((value, idx) => (
                  <motion.li
                    key={value.number}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: "easeOut",
                    }}
                    className="group flex items-baseline justify-between gap-6 py-5 transition-colors duration-300 hover:bg-white/[0.02] sm:py-6"
                  >
                    <div className="flex items-baseline gap-6 transition-transform duration-300 group-hover:translate-x-2 sm:gap-8">
                      <span className="font-[family-name:var(--font-serif)] text-lg italic font-semibold text-[#e0b95a] sm:text-xl">
                        {value.number}
                      </span>
                      <h3 className="text-lg font-medium tracking-tight text-white/90 transition-colors duration-300 group-hover:text-white sm:text-xl">
                        {value.title}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-[#edd37e] transition-all duration-300 group-hover:w-10"
                    />
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
