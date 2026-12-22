"use client";

import { motion } from "framer-motion";
import { BRAND_PROFILE, CORE_VALUES } from "@/data/navigation";

export function ValuesSection() {
  return (
    <section
      id="values"
      className="relative border-t border-white/10 bg-[#111215] py-24 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Rail */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <span className="bg-gold-metallic h-6 w-[2px]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              Mission, Vision &amp; Values
            </span>
          </div>
          <p className="hidden text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/45 md:block">
            {BRAND_PROFILE.altTagline}
          </p>
        </motion.div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-14 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#e0b95a]">
              Our Mission
            </p>
            <p className="mt-5 font-[family-name:var(--font-serif)] text-2xl leading-snug text-white sm:text-[1.7rem]">
              {BRAND_PROFILE.mission}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl border border-[#e0b95a]/25 bg-[#e0b95a]/[0.04] p-8 sm:p-10"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#edd37e]">
              Our Vision
            </p>
            <p className="mt-5 font-[family-name:var(--font-serif)] text-2xl leading-snug text-white sm:text-[1.7rem]">
              {BRAND_PROFILE.vision}
            </p>
          </motion.div>
        </div>

        {/* 6 Core Values Hairline Grid */}
        <div className="mt-14">
          <p className="mb-8 text-[11px] font-bold uppercase tracking-[0.24em] text-white/55">
            Core Values
          </p>
          <div className="grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, idx) => (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="flex items-center gap-4 border-b border-r border-white/10 px-7 py-7 transition-colors hover:bg-white/[0.025]"
              >
                <span className="font-mono text-xs font-semibold text-[#e0b95a]">
                  {value.number}
                </span>
                <h3 className="text-base font-medium tracking-tight text-white">
                  {value.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
