"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_SCENES, type HeroScene } from "@/data/navigation";
import {
  fetchHeroFrameBlob,
  getHeroFrameConfig,
  isMobileHeroViewport,
} from "@/lib/heroFrameStore";

// Balanced decoded ImageBitmap windows (mobile uses native 720x1280 portrait frames; desktop uses 1920x1080)
const DESKTOP_WINDOW_BEHIND = 16;
const DESKTOP_WINDOW_AHEAD = 24;
const MOBILE_WINDOW_BEHIND = 6;
const MOBILE_WINDOW_AHEAD = 10;
const IDLE_SWITCH_MS = 3800;
const FILM_GRAIN_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function getSceneRange(
  scene: HeroScene,
  isMobile: boolean
): { start: number; end: number } {
  return isMobile
    ? { start: scene.mobileStartFrame, end: scene.mobileEndFrame }
    : { start: scene.startFrame, end: scene.endFrame };
}

function getSceneIndex(frameNumber: number, isMobile: boolean): number {
  const idx = HERO_SCENES.findIndex((scene) => {
    const { start, end } = getSceneRange(scene, isMobile);
    return frameNumber >= start && frameNumber <= end;
  });
  return idx === -1 ? 0 : idx;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bitmapsRef = useRef<Map<number, ImageBitmap>>(new Map());
  const loadingRef = useRef<Set<number>>(new Set());
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetFrameRef = useRef<number>(0);
  const displayedFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const activeSceneRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const lastActivityRef = useRef<number>(0);
  const heroProgressRef = useRef<number>(0);
  const jumpToSceneRef = useRef<((sceneIdx: number) => void) | null>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);

  const activeScene = HERO_SCENES[activeSceneIndex] ?? HERO_SCENES[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let isCancelled = false;
    rafIdRef.current = null;
    lastDrawnFrameRef.current = -1;
    loadingRef.current.clear();
    lastActivityRef.current = performance.now();
    const isMobile = isMobileHeroViewport();
    const { totalFrames } = getHeroFrameConfig(isMobile);
    const windowBehind = isMobile ? MOBILE_WINDOW_BEHIND : DESKTOP_WINDOW_BEHIND;
    const windowAhead = isMobile ? MOBILE_WINDOW_AHEAD : DESKTOP_WINDOW_AHEAD;
    const scrollRunway = isMobile ? "+=2000" : "+=3000";

    const updateProgressBars = (frameNumber: number) => {
      const sceneIdx = getSceneIndex(frameNumber, isMobile);
      if (sceneIdx !== activeSceneRef.current) {
        activeSceneRef.current = sceneIdx;
        setActiveSceneIndex(sceneIdx);
      }

      for (let i = 0; i < HERO_SCENES.length; i++) {
        const bar = barRefs.current[i];
        if (!bar) continue;
        const { start, end } = getSceneRange(HERO_SCENES[i], isMobile);
        let pct = 0;
        if (i < sceneIdx) {
          pct = 100;
        } else if (i === sceneIdx) {
          const len = end - start + 1;
          pct = Math.min(100, Math.max(6, ((frameNumber - start + 1) / len) * 100));
        }
        bar.style.width = `${pct}%`;
      }
    };

    const drawFrame = (frameIndex: number): boolean => {
      const safeIndex = Math.max(
        0,
        Math.min(totalFrames - 1, Math.round(frameIndex))
      );
      let bitmap = bitmapsRef.current.get(safeIndex);

      if (!bitmap) {
        // Only fall back within +-6 frames so visuals never snap across scenes
        for (let offset = 1; offset <= 6; offset++) {
          const prev = bitmapsRef.current.get(safeIndex - offset);
          if (prev) {
            bitmap = prev;
            break;
          }
          const next = bitmapsRef.current.get(safeIndex + offset);
          if (next) {
            bitmap = next;
            break;
          }
        }
      }

      if (!bitmap) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const rawWidth = Math.max(1, rect.width * dpr);
      const rawHeight = Math.max(1, rect.height * dpr);
      const capRatio = Math.min(
        1,
        bitmap.width / rawWidth,
        bitmap.height / rawHeight
      );
      const targetWidth = Math.max(1, Math.round(rawWidth * capRatio));
      const targetHeight = Math.max(1, Math.round(rawHeight * capRatio));

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      const scale = Math.max(
        targetWidth / bitmap.width,
        targetHeight / bitmap.height
      );
      const drawWidth = bitmap.width * scale;
      const drawHeight = bitmap.height * scale;
      const offsetX = (targetWidth - drawWidth) / 2;
      const offsetY = (targetHeight - drawHeight) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
      return true;
    };

    const evictOutsideWindow = (centerIdx: number) => {
      const minKeep = Math.max(0, centerIdx - windowBehind);
      const maxKeep = Math.min(totalFrames - 1, centerIdx + windowAhead);

      for (const [idx, bmp] of bitmapsRef.current.entries()) {
        const isSceneStart = HERO_SCENES.some(
          (s) => getSceneRange(s, isMobile).start - 1 === idx
        );
        if (!isSceneStart && (idx < minKeep || idx > maxKeep)) {
          bmp.close();
          bitmapsRef.current.delete(idx);
        }
      }
    };

    const ensureFrame = async (idx: number, keepPinned = false) => {
      if (
        isCancelled ||
        idx < 0 ||
        idx >= totalFrames ||
        bitmapsRef.current.has(idx) ||
        loadingRef.current.has(idx)
      ) {
        return;
      }

      loadingRef.current.add(idx);
      try {
        const blob = await fetchHeroFrameBlob(idx, isMobile);
        if (!blob || isCancelled) return;

        // Decode at full native resolution (720x1280 portrait on mobile; 1920x1080 landscape on desktop)
        const bitmap = await createImageBitmap(blob);
        if (isCancelled) {
          bitmap.close();
          return;
        }

        const center = Math.round(displayedFrameRef.current);
        const target = Math.round(targetFrameRef.current);
        const nearCenter =
          idx >= center - windowBehind - 4 && idx <= center + windowAhead + 4;
        const nearTarget =
          idx >= target - windowBehind - 4 && idx <= target + windowAhead + 4;
        if (!keepPinned && !nearCenter && !nearTarget) {
          bitmap.close();
          return;
        }

        bitmapsRef.current.set(idx, bitmap);
        if (idx === Math.round(displayedFrameRef.current)) {
          drawFrame(idx);
          lastDrawnFrameRef.current = idx;
        }
      } catch {
        // Ignore transient aborted/failed frame decodes
      } finally {
        loadingRef.current.delete(idx);
      }
    };

    const updateWindow = (centerIdx: number) => {
      evictOutsideWindow(centerIdx);
      const minIdx = Math.max(0, centerIdx - windowBehind);
      const maxIdx = Math.min(totalFrames - 1, centerIdx + windowAhead);
      void ensureFrame(centerIdx);
      for (
        let offset = 1;
        offset <= Math.max(windowBehind, windowAhead);
        offset++
      ) {
        if (centerIdx + offset <= maxIdx) void ensureFrame(centerIdx + offset);
        if (centerIdx - offset >= minIdx) void ensureFrame(centerIdx - offset);
      }
    };

    const tickAnimation = () => {
      rafIdRef.current = null;
      if (isCancelled) return;

      const target = targetFrameRef.current;
      const diff = target - displayedFrameRef.current;
      if (Math.abs(diff) < 0.08) {
        displayedFrameRef.current = target;
      } else {
        const lerp = Math.abs(diff) > 20 ? 0.36 : 0.24;
        displayedFrameRef.current += diff * lerp;
        rafIdRef.current = requestAnimationFrame(tickAnimation);
      }

      const rounded = Math.round(displayedFrameRef.current);
      if (rounded !== lastDrawnFrameRef.current) {
        // Prioritize decoding the destination window on large jumps instead of thrashing skipped frames
        const windowCenter = Math.abs(diff) > 8 ? Math.round(target) : rounded;
        updateWindow(windowCenter);
        updateProgressBars(rounded + 1);
        if (drawFrame(rounded)) {
          lastDrawnFrameRef.current = rounded;
        }
      }
    };

    const setTargetFrame = (nextFrame: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(totalFrames - 1, nextFrame));
      targetFrameRef.current = clamped;

      if (immediate) {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
        displayedFrameRef.current = clamped;
        updateWindow(clamped);
        updateProgressBars(clamped + 1);
        if (drawFrame(clamped)) {
          lastDrawnFrameRef.current = clamped;
        }
        return;
      }

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(tickAnimation);
      }
    };

    // Initial decode of window + 4 scene start frames
    setTargetFrame(0, true);
    for (const scene of HERO_SCENES) {
      void ensureFrame(getSceneRange(scene, isMobile).start - 1, true);
    }

    jumpToSceneRef.current = (sceneIdx: number) => {
      const targetScene = HERO_SCENES[sceneIdx];
      if (!targetScene) return;
      lastActivityRef.current = performance.now();
      setTargetFrame(getSceneRange(targetScene, isMobile).start - 1, true);
    };

    const markUserScroll = () => {
      lastActivityRef.current = performance.now();
    };

    const idleInterval = setInterval(() => {
      if (isCancelled) return;
      const heroInView = heroProgressRef.current < 0.98 && window.scrollY < 3200;
      const idleElapsed = performance.now() - lastActivityRef.current;
      if (heroInView && idleElapsed >= IDLE_SWITCH_MS) {
        const nextSceneIdx = (activeSceneRef.current + 1) % HERO_SCENES.length;
        const nextFirstFrame =
          getSceneRange(HERO_SCENES[nextSceneIdx], isMobile).start - 1;
        lastActivityRef.current = performance.now();
        setTargetFrame(nextFirstFrame, true);
      }
    }, 500);

    const onResize = () => {
      drawFrame(Math.round(displayedFrameRef.current));
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", markUserScroll, { passive: true });
    window.addEventListener("wheel", markUserScroll, { passive: true });
    window.addEventListener("touchstart", markUserScroll, { passive: true });

    gsap.registerPlugin(ScrollTrigger);

    const gsapCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: scrollRunway,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          heroProgressRef.current = self.progress;
          lastActivityRef.current = performance.now();
          setTargetFrame(self.progress * (totalFrames - 1));
        },
      });
    }, section);

    return () => {
      isCancelled = true;
      clearInterval(idleInterval);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", markUserScroll);
      window.removeEventListener("wheel", markUserScroll);
      window.removeEventListener("touchstart", markUserScroll);
      gsapCtx.revert();
      for (const bmp of bitmapsRef.current.values()) {
        bmp.close();
      }
      bitmapsRef.current.clear();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#111215]"
    >
      {/* Full-Bleed Canvas Background — Razor-Sharp Native Pixels on Mobile; Optical Soften Kept on Desktop */}
      <canvas
        ref={canvasRef}
        aria-label="TISSORA CONCEPTS luxury wedding planning and event production showcase"
        className="absolute inset-0 h-full w-full transform-gpu brightness-[0.96] contrast-[1.03] saturate-[0.96] md:scale-[1.015] md:brightness-[0.94] md:contrast-[1.04] md:saturate-[0.9] md:blur-[0.5px]"
      />

      {/* Unified Warm Luxury Color-Grade Wash (melds all 4 clips into one cohesive film tone) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(237,211,126,0.22) 0%, rgba(205,173,70,0.08) 45%, rgba(17,18,21,0.55) 100%)",
        }}
      />

      {/* Soft Cinematic Radial Vignette (keeps center vivid, softens edge artifacts & corner mark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 82% 76% at 50% 48%, transparent 38%, rgba(17,18,21,0.58) 100%), radial-gradient(circle at 100% 100%, rgba(17,18,21,0.6) 0%, transparent 18%)",
        }}
      />

      {/* Top & Bottom Edge Scrims (navbar legibility at scrollY=0 + grounded scene tabs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111215]/60 via-transparent to-[#111215]/74"
      />

      {/* Subtle 35mm Film Grain Overlay (lighter on mobile to preserve crispness; zero animation cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay md:opacity-[0.045]"
        style={{
          backgroundImage: FILM_GRAIN_URI,
          backgroundRepeat: "repeat",
          backgroundSize: "160px 160px",
        }}
      />

      {/* Clean Swiss Editorial Content */}
              <div className="relative z-10 flex h-full w-full flex-col justify-end">
                <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-4 pt-20 sm:px-6 sm:pb-6 sm:pt-24 lg:px-10">
                  {/* Compact Frosted Glass Card — Lighter Mobile Surface (avoids per-frame canvas blur jank); Preserved on Desktop */}
                  <div className="max-w-[330px] rounded-xl border border-white/15 bg-[#111215]/72 p-3.5 shadow-[0_16px_44px_rgba(0,0,0,0.35)] sm:max-w-[410px] sm:rounded-2xl sm:bg-[#111215]/38 sm:p-6 sm:backdrop-blur-md">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScene.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                      >
                        <div className="mb-1.5 flex items-center gap-2 sm:mb-2.5">
                          <span className="font-mono text-[10px] font-semibold text-[#edd37e] sm:text-[11px]">
                            {activeScene.index}
                          </span>
                          <span className="h-px w-3.5 bg-[#e0b95a]/60 sm:w-4" />
                          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-[10px] sm:tracking-[0.26em]">
                            {activeScene.eyebrow}
                          </p>
                        </div>

                        <h1 className="font-[family-name:var(--font-serif)] text-2xl font-medium leading-[1.02] tracking-tight text-white sm:text-5xl sm:leading-[0.98]">
                          {activeScene.headlineTop}{" "}
                          <span className="text-gold-metallic italic font-semibold">
                            {activeScene.headlineGold}
                          </span>
                        </h1>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-white/85 sm:mt-3 sm:line-clamp-none sm:text-[13px] sm:leading-relaxed">
                      {activeScene.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                  <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
                    <a
                      href="#services"
                      className="bg-gold-metallic group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#111215] shadow-md transition-transform duration-200 hover:scale-[1.02] sm:gap-2 sm:px-5 sm:py-2 sm:text-[13px]"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                    </a>

                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white transition-colors duration-200 hover:border-[#edd37e] hover:text-[#edd37e] sm:gap-1.5 sm:px-5 sm:py-2 sm:text-[13px]"
                    >
                      <span>Plan Your Event</span>
                      <ArrowUpRight className="h-3 w-3 text-[#e0b95a] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

                {/* 4-Chapter Scene Bar — Solid #111215 on Mobile Only (hides Gemini sparkle); Transparent on Desktop */}
                <div className="w-full border-t border-[#e0b95a]/20 bg-[#111215] py-5 md:border-t-0 md:bg-transparent md:py-0 md:pb-10">
                  <div className="mx-auto flex min-h-[76px] max-w-7xl flex-col justify-center gap-2.5 px-4 sm:px-6 md:min-h-0 md:flex-row md:items-center md:justify-between md:gap-4 md:border-t md:border-white/15 md:pt-4 lg:px-10">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:flex sm:items-center sm:gap-8">
                      {HERO_SCENES.map((scene, idx) => {
                        const isActive = idx === activeSceneIndex;
                        return (
                          <button
                            key={scene.id}
                            type="button"
                            onClick={() => jumpToSceneRef.current?.(idx)}
                            className="min-w-0 text-left focus:outline-none sm:min-w-[120px]"
                          >
                            <div className="flex items-center gap-1.5 text-[10px] tracking-wide sm:gap-2 sm:text-xs">
                              <span
                                className={`font-mono text-[9.5px] transition-colors sm:text-[11px] ${isActive ? "text-[#edd37e]" : "text-white/45"
                                  }`}
                              >
                                {scene.index}
                              </span>
                              <span
                                className={`truncate font-medium transition-colors ${isActive ? "text-white" : "text-white/55 hover:text-white/80"
                                  }`}
                              >
                                {scene.label}
                              </span>
                            </div>
                            <div className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-white/15 sm:mt-1.5">
                              <div
                                ref={(el) => {
                                  barRefs.current[idx] = el;
                                }}
                                className="bg-gold-metallic h-full"
                                style={{ width: idx === 0 ? "6%" : "0%" }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>

                      <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#edd37e] md:flex">
                        <span>Scroll</span>
                        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              );
}
