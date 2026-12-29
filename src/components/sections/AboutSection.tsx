"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Compass, Layers, Play } from "lucide-react";
import {
  ABOUT_IMAGE_PAIRS,
  ABOUT_STATS,
  ABOUT_VALUE_PROPS,
  type ValueProp,
} from "@/data/navigation";
import { useGuest } from "@/components/providers/GuestProvider";

function ValuePropIcon({ name }: { name: ValueProp["iconName"] }) {
  const cls = "h-5 w-5 text-[#cdad46]";
  switch (name) {
    case "compass":
      return <Compass className={cls} strokeWidth={1.6} />;
    case "layers":
      return <Layers className={cls} strokeWidth={1.6} />;
    case "award":
      return <Award className={cls} strokeWidth={1.6} />;
  }
}

export function AboutSection() {
  const { guestName } = useGuest();
  const [pairIndex, setPairIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPairIndex((prev) => (prev + 1) % ABOUT_IMAGE_PAIRS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const activePair = ABOUT_IMAGE_PAIRS[pairIndex];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#111215]/10 bg-[#FAF9F6] py-20 text-[#111215] sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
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
              01 / About Us
            </span>
          </div>

          <p className="hidden text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#111215]/55 md:block">
            Ahmedabad, Gujarat, India &bull; 5+ Years Experience
          </p>
        </motion.div>

        {/* Clean Single-Focus 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Editorial Copy & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#111215]/55">
              {guestName
                ? `${guestName}, here's a little about us`
                : "Who We Are"}
            </p>

            <h2 className="font-[family-name:var(--font-sans)] text-5xl font-extrabold leading-[1.01] tracking-[-0.035em] text-[#111215] sm:text-6xl xl:text-[4.3rem]">
              Luxury
              <span className="text-gold-metallic block font-[family-name:var(--font-serif)] font-semibold italic tracking-normal">
                Wedding &amp;
              </span>
              Event Design.
            </h2>

            <p className="mt-6 max-w-[440px] text-[15px] leading-[1.64] text-[#111215]/75">
              TISSORA CONCEPTS is a luxury event management, design and
              production firm based in Ahmedabad, Gujarat with over five years
              of experience. From intimate gatherings to grand destination
              weddings and corporate celebrations, we combine creativity,
              precision, and attention to detail to transform ideas into
              immersive experiences.
            </p>

            <p className="mt-4 max-w-[440px] font-[family-name:var(--font-serif)] text-lg italic leading-snug text-[#111215]/85">
              &ldquo;Every celebration has a story. We create the experience
              that brings it to life.&rdquo;
            </p>

            <div className="my-7 h-[1.5px] w-8 bg-[#cdad46]" />

            <div className="mb-9 flex flex-wrap items-center gap-6">
              {ABOUT_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={
                    idx > 0 ? "border-l border-[#111215]/12 pl-6" : ""
                  }
                >
                  <div className="text-2xl font-extrabold tracking-tight text-[#111215] sm:text-[26px]">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#111215]/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#services"
              className="group flex items-center gap-4 focus:outline-none"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#111215]/25 bg-white text-[#111215] transition-all duration-300 group-hover:border-[#cdad46] group-hover:bg-[#111215] group-hover:text-[#edd37e]">
                <Play className="ml-0.5 h-4 w-4" strokeWidth={1.8} />
              </span>
              <span className="shrink-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#cdad46]">
                  Explore Our Services
                </span>
                <span className="block text-sm font-semibold text-[#111215]">
                  Seven Specialized Services
                </span>
              </span>
              <span className="h-px flex-1 bg-[#111215]/15 transition-colors duration-300 group-hover:bg-[#cdad46]" />
            </a>
          </motion.div>

          {/* Column 2: Clean Single-Focus Overlapping Arches with Synchronized Changing Pairs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col items-center lg:col-span-4"
          >
            <div className="relative h-[470px] w-[310px] sm:w-[340px]">
              {/* Primary Arch */}
              <div className="relative z-10 h-[430px] w-[264px] overflow-hidden rounded-t-[140px] bg-[#111215] shadow-[0_20px_48px_rgba(17,18,21,0.14)] sm:w-[278px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePair.primarySrc}
                    src={activePair.primarySrc}
                    alt={activePair.primaryAlt}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: "easeInOut" }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Secondary Overlapping Arch */}
              <div className="absolute bottom-0 right-0 z-20 h-[250px] w-[172px] overflow-hidden rounded-t-[95px] border-4 border-[#FAF9F6] bg-[#111215] shadow-[0_16px_42px_rgba(17,18,21,0.18)] sm:-right-3 sm:w-[186px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePair.secondarySrc}
                    src={activePair.secondarySrc}
                    alt={activePair.secondaryAlt}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: "easeInOut" }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Clean Theme Indicator Dots */}
            <div className="mt-5 flex items-center gap-3">
              {ABOUT_IMAGE_PAIRS.map((pair, idx) => {
                const active = idx === pairIndex;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => setPairIndex(idx)}
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
                      active
                        ? "bg-[#111215] text-[#edd37e]"
                        : "text-[#111215]/50 hover:text-[#111215]"
                    }`}
                  >
                    {pair.theme}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Column 3: Clean Value Props */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
            className="lg:col-span-3 lg:pl-2"
          >
            <div className="flex flex-col gap-8">
              {ABOUT_VALUE_PROPS.map((prop) => (
                <div key={prop.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cdad46]/35 bg-[#e0b95a]/10">
                    <ValuePropIcon name={prop.iconName} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-bold tracking-tight text-[#111215]">
                      {prop.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.55] text-[#111215]/68">
                      {prop.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
