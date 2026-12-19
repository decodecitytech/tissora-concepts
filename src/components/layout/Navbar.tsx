"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-500 ease-out">
      <div
        className={`pointer-events-auto flex w-full items-center justify-between transition-all duration-500 ease-out ${
          scrolled
            ? "mx-4 mt-4 h-16 max-w-4xl rounded-full border border-white/15 bg-[#0a0a0b]/60 px-6 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-7"
            : "mx-auto h-20 max-w-7xl border border-transparent bg-transparent px-6 lg:px-10"
        }`}
      >
        <a
          href="#hero"
          aria-label="Tissora Concepts Home"
          className="relative flex items-center focus:outline-none"
        >
          <img
            src="/images/tissora-logo.png"
            alt="Tissora Concepts"
            className={`w-auto object-contain transition-all duration-500 ${
              scrolled ? "h-7 sm:h-8" : "h-9 sm:h-10"
            }`}
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`group relative py-1 text-[13px] font-medium tracking-[0.06em] transition-colors ${
                  isActive
                    ? "text-[#edd37e]"
                    : "text-white/85 hover:text-[#edd37e]"
                }`}
              >
                {item.label}
                <span
                  className={`bg-gold-metallic absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/35 text-[#edd37e] backdrop-blur-md transition hover:border-[#e0b95a]/60 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto fixed inset-x-4 top-22 rounded-2xl border border-white/15 bg-[#0a0a0b]/85 px-6 py-4 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setMobileOpen(false);
                    }}
                    className={`border-b border-white/5 py-3 text-sm font-medium tracking-wide last:border-b-0 transition-colors ${
                      isActive
                        ? "text-[#edd37e]"
                        : "text-white/85 hover:text-[#edd37e]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
