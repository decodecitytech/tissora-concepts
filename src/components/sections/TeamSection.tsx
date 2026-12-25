"use client";

import { motion } from "framer-motion";
import { GraduationCap, Mail, Phone, Quote } from "lucide-react";
import { BRAND_PROFILE, FOUNDERS } from "@/data/navigation";

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative border-t border-[#111215]/10 bg-[#FAF9F6] py-24 text-[#111215] sm:py-28"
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
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#111215]">
              04 / Our Team
            </span>
          </div>
          <p className="hidden text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#111215]/55 md:block">
            {BRAND_PROFILE.experience} Experience &bull; {BRAND_PROFILE.location}
          </p>
        </motion.div>

        {/* Heading & Story Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-8 border-b border-[#111215]/10 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-6">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#cdad46]">
              The Co-Founders
            </p>
            <h2 className="font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.02] tracking-tight text-[#111215] sm:text-5xl lg:text-6xl">
              Three Minds.{" "}
              <span className="text-gold-metallic italic font-semibold">
                One Vision.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-[15px] leading-[1.68] text-[#111215]/75">
              Founded by three individuals sharing a passion for events, design
              and experiences, {BRAND_PROFILE.name} brings a fresh perspective
              to the luxury event industry—turning countless details, emotions,
              and carefully curated moments into lasting experiences.
            </p>
          </div>
        </motion.div>

        {/* 3-Column Founders Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {FOUNDERS.map((founder, idx) => (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col"
            >
              {/* Minimalist Architectural Arch Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[140px] border border-[#111215]/10 bg-[#111215] transition-colors duration-500 group-hover:border-[#cdad46]/50">
                <img
                  src={founder.image}
                  alt={`${founder.name} — ${founder.role}, ${BRAND_PROFILE.name}`}
                  loading="lazy"
                  decoding="async"
                  style={
                    founder.imagePosition
                      ? { objectPosition: founder.imagePosition }
                      : undefined
                  }
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111215]/60 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-t-[126px] border border-[#e0b95a]/25 transition-colors duration-500 group-hover:border-[#edd37e]/55"
                />
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-[#edd37e]">
                  0{idx + 1} &bull; {founder.initials}
                </span>
              </div>

              {/* Exact Name & Position */}
              <div className="border-b border-[#111215]/12 pb-5 pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-[family-name:var(--font-serif)] text-2xl font-medium tracking-tight text-[#111215] sm:text-[1.65rem]">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#cdad46]">
                      {founder.role}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 text-xs text-[#111215]/60">
                  <p className="flex items-center gap-1.5">
                    <GraduationCap
                      className="h-3.5 w-3.5 shrink-0 text-[#cdad46]"
                      strokeWidth={1.6}
                    />
                    <span>{founder.qualification}</span>
                  </p>
                  {founder.phone && founder.phoneHref && (
                    <p className="flex items-center gap-1.5">
                      <Phone
                        className="h-3.5 w-3.5 shrink-0 text-[#cdad46]"
                        strokeWidth={1.6}
                      />
                      <a
                        href={`tel:${founder.phoneHref}`}
                        className="transition-colors hover:text-[#111215]"
                      >
                        {founder.phone}
                      </a>
                    </p>
                  )}
                  {founder.email && (
                    <p className="flex items-center gap-1.5">
                      <Mail
                        className="h-3.5 w-3.5 shrink-0 text-[#cdad46]"
                        strokeWidth={1.6}
                      />
                      <a
                        href={`mailto:${founder.email}`}
                        className="truncate transition-colors hover:text-[#111215]"
                      >
                        {founder.email}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Founding Story Quote */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-16 flex flex-col items-center rounded-2xl border border-[#111215]/10 bg-white px-8 py-10 text-center sm:px-14 sm:py-12"
        >
          <Quote className="h-6 w-6 text-[#cdad46]/60" strokeWidth={1.5} />
          <p className="mt-4 max-w-2xl font-[family-name:var(--font-serif)] text-2xl italic font-medium leading-snug text-[#111215] sm:text-3xl">
            &ldquo;{BRAND_PROFILE.storyQuote}&rdquo;
          </p>
          <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#cdad46]">
            {BRAND_PROFILE.name} &bull; {BRAND_PROFILE.experience} Experience
          </p>
        </motion.div>
      </div>
    </section>
  );
}
