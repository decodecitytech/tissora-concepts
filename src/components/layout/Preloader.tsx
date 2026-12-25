"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  fetchHeroFrameBlob,
  getHeroFrameConfig,
  isMobileHeroViewport,
} from "@/lib/heroFrameStore";

// 5 vertical curtain panels with staggered opening delays (center-first cascade)
const CURTAIN_DELAYS = [0.16, 0.08, 0.0, 0.12, 0.22];

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const unlockScroll = () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    let completed = 0;
    let nextIdx = 0;
    const isMobile = isMobileHeroViewport();
    const { totalFrames } = getHeroFrameConfig(isMobile);
    const concurrency = isMobile ? 4 : 10;

    const preloadNext = async () => {
      while (!cancelled && nextIdx < totalFrames) {
        const idx = nextIdx++;
        try {
          await fetchHeroFrameBlob(idx, isMobile);
        } catch {
          // Do not stall preloader if a single frame errors
        } finally {
          if (!cancelled) {
            completed += 1;
            setProgress(Math.round((completed / totalFrames) * 100));
          }
        }
      }
    };

    void Promise.all(
      Array.from({ length: concurrency }, () => preloadNext())
    ).then(() => {
      if (cancelled) return;
      setProgress(100);
      setTimeout(() => {
        if (!cancelled) {
          setExiting(true);
          unlockScroll();
        }
      }, 220);
      setTimeout(() => {
        if (!cancelled) setUnmounted(true);
      }, 1300);
    });

    return () => {
      cancelled = true;
      unlockScroll();
    };
  }, []);

  if (unmounted) return null;

  return (
    <div
      aria-label="Loading TISSORA CONCEPTS"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ pointerEvents: exiting ? "none" : "auto" }}
    >
      {/* 5 Vertical Staggered Curtain Layers */}
      <div className="grid h-full w-full grid-cols-5">
        {CURTAIN_DELAYS.map((delay, idx) => (
          <motion.div
            key={idx}
            initial={{ y: "0%" }}
            animate={{ y: exiting ? "-100%" : "0%" }}
            transition={{
              duration: 0.78,
              delay: exiting ? 0.16 + delay : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full border-r border-white/[0.04] bg-[#111215] last:border-r-0 will-change-transform"
          />
        ))}
      </div>

      {/* Centered Simple Logo & Single Metallic Gold Line */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
      >
        <img
          src="/images/tissora-logo.png"
          alt="TISSORA CONCEPTS"
          className="h-10 w-auto object-contain sm:h-12"
        />

        <div className="mt-7 h-[1.5px] w-48 overflow-hidden bg-white/12 sm:w-56">
          <div
            className="bg-gold-metallic h-full w-full origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </motion.div>
    </div>
  );
}
