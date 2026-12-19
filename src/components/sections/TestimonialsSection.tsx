"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/navigation";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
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
              Client Stories
            </span>
          </div>
          <p className="hidden text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#111215]/55 md:block">
            Trusted Across Private &amp; Corporate Events
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <h2 className="font-[family-name:var(--font-serif)] text-4xl font-medium tracking-tight text-[#111215] sm:text-5xl">
            Reflections From{" "}
            <span className="text-gold-metallic italic font-semibold">
              Our Clients
            </span>
          </h2>
        </motion.div>

        {/* Clean 3-Column Swiss Testimonial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#111215]/10 bg-white p-8 shadow-[0_12px_36px_rgba(17,18,21,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#cdad46]">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#e0b95a] text-[#cdad46]"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-5 w-5 text-[#cdad46]/50"
                    strokeWidth={1.5}
                  />
                </div>

                <p className="mt-6 text-[15px] leading-[1.68] text-[#111215]/82">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 border-t border-[#111215]/8 pt-5">
                <p className="text-sm font-bold tracking-tight text-[#111215]">
                  {item.author}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#111215]/55">
                  <span>{item.role}</span>
                  <span className="font-medium text-[#cdad46]">
                    {item.eventTag}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
