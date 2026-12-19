"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_SCENES } from "@/data/navigation";
import {
  TOTAL_HERO_FRAMES,
  fetchHeroFrameBlob,
} from "@/lib/heroFrameStore";

// Balanced decoded ImageBitmap window (~40 frames max in GPU/RAM; zero 1.8GB bloat)
const WINDOW_BEHIND = 16;
const WINDOW_AHEAD = 24;
const IDLE_SWITCH_MS = 3800;

function getSceneIndex(frameNumber: number): number {
  const idx = HERO_SCENES.findIndex(
    (scene) => frameNumber >= scene.startFrame && frameNumber <= scene.endFrame
  );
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
    lastActivityRef.current = performance.now();

    const updateProgressBars = (frameNumber: number) => {
      const sceneIdx = getSceneIndex(frameNumber);
      if (sceneIdx !== activeSceneRef.current) {
        activeSceneRef.current = sceneIdx;
        setActiveSceneIndex(sceneIdx);
      }

      for (let i = 0; i < HERO_SCENES.length; i++) {
        const bar = barRefs.current[i];
        if (!bar) continue;
        const scene = HERO_SCENES[i];
        let pct = 0;
        if (i < sceneIdx) {
          pct = 100;
        } else if (i === sceneIdx) {
          const len = scene.endFrame - scene.startFrame + 1;
          pct = Math.min(
            100,
            Math.max(6, ((frameNumber - scene.startFrame + 1) / len) * 100)
          );
        }
        bar.style.width = `${pct}%`;
      }
    };

    const drawFrame = (frameIndex: number): boolean => {
      const safeIndex = Math.max(
        0,
        Math.min(TOTAL_HERO_FRAMES - 1, Math.round(frameIndex))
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

      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const rect = canvas.getBoundingClientRect();
      // Never allocate a canvas buffer larger than the decoded frame itself
      const capRatio = Math.min(1, bitmap.width / Math.max(1, rect.width * dpr));
      const targetWidth = Math.max(1, Math.round(rect.width * dpr * capRatio));
      const targetHeight = Math.max(1, Math.round(rect.height * dpr * capRatio));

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
      ctx.imageSmoothingQuality = "low";
      ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
      return true;
    };

    const evictOutsideWindow = (centerIdx: number) => {
      const minKeep = Math.max(0, centerIdx - WINDOW_BEHIND);
      const maxKeep = Math.min(TOTAL_HERO_FRAMES - 1, centerIdx + WINDOW_AHEAD);

      for (const [idx, bmp] of bitmapsRef.current.entries()) {
        const isSceneStart = HERO_SCENES.some((s) => s.startFrame - 1 === idx);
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
        idx >= TOTAL_HERO_FRAMES ||
        bitmapsRef.current.has(idx) ||
        loadingRef.current.has(idx)
      ) {
        return;
      }

      loadingRef.current.add(idx);
      try {
        const blob = await fetchHeroFrameBlob(idx);
        if (!blob || isCancelled) return;

        const bitmap = await createImageBitmap(blob);
        if (isCancelled) {
          bitmap.close();
          return;
        }

        const center = Math.round(displayedFrameRef.current);
        if (
          !keepPinned &&
          (idx < center - WINDOW_BEHIND - 6 || idx > center + WINDOW_AHEAD + 6)
        ) {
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
      const minIdx = Math.max(0, centerIdx - WINDOW_BEHIND);
      const maxIdx = Math.min(TOTAL_HERO_FRAMES - 1, centerIdx + WINDOW_AHEAD);
      void ensureFrame(centerIdx);
      for (
        let offset = 1;
        offset <= Math.max(WINDOW_BEHIND, WINDOW_AHEAD);
        offset++
      ) {
        if (centerIdx + offset <= maxIdx) void ensureFrame(centerIdx + offset);
        if (centerIdx - offset >= minIdx) void ensureFrame(centerIdx - offset);
      }
    };

    const tickAnimation = () => {
      rafIdRef.current = null;
      if (isCancelled) return;

      const diff = targetFrameRef.current - displayedFrameRef.current;
      if (Math.abs(diff) < 0.08) {
        displayedFrameRef.current = targetFrameRef.current;
      } else {
        displayedFrameRef.current += diff * 0.24;
        rafIdRef.current = requestAnimationFrame(tickAnimation);
      }

      const rounded = Math.round(displayedFrameRef.current);
      if (rounded !== lastDrawnFrameRef.current) {
        updateWindow(rounded);
        updateProgressBars(rounded + 1);
        if (drawFrame(rounded)) {
          lastDrawnFrameRef.current = rounded;
        }
      }
    };

    const setTargetFrame = (nextFrame: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(TOTAL_HERO_FRAMES - 1, nextFrame));
      targetFrameRef.current = clamped;

      if (immediate) {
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
      void ensureFrame(scene.startFrame - 1, true);
    }

    jumpToSceneRef.current = (sceneIdx: number) => {
      const targetScene = HERO_SCENES[sceneIdx];
      if (!targetScene) return;
      lastActivityRef.current = performance.now();
      setTargetFrame(targetScene.startFrame - 1, true);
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
        const nextFirstFrame = HERO_SCENES[nextSceneIdx].startFrame - 1;
        lastActivityRef.current = performance.now();
        setTargetFrame(nextFirstFrame, true);
      }
    }, 500);

    const onResize = () => {
      drawFrame(Math.round(displayedFrameRef.current));
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("wheel", markUserScroll, { passive: true });
    window.addEventListener("touchstart", markUserScroll, { passive: true });

    gsap.registerPlugin(ScrollTrigger);
    const playhead = { frame: 0 };

    const gsapCtx = gsap.context(() => {
      gsap.to(playhead, {
        frame: TOTAL_HERO_FRAMES - 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3000",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            heroProgressRef.current = self.progress;
            lastActivityRef.current = performance.now();
            setTargetFrame(playhead.frame);
          },
        },
      });
    }, section);

    return () => {
      isCancelled = true;
      clearInterval(idleInterval);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener("resize", onResize);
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
      {/* Crisp Full-Bleed Canvas Background */}
      <canvas
        ref={canvasRef}
        aria-label="Tissora Concepts event production and celebration showcase"
        className="absolute inset-0 h-full w-full"
      />

      {/* Light Bottom Edge Scrim Only — Keeps Background Vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"
      />

      {/* Clean Swiss Editorial Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-5 pt-20 sm:px-6 sm:pb-8 sm:pt-24 lg:px-10 lg:pb-10">
        {/* Compact Frosted Glass Card — Ultra-Compact on Mobile so Background Stays Open; Preserved on Desktop */}
        <div className="mb-3 max-w-[330px] rounded-xl border border-white/15 bg-[#111215]/32 p-3.5 shadow-[0_16px_44px_rgba(0,0,0,0.35)] backdrop-blur-md sm:mb-6 sm:max-w-[410px] sm:rounded-2xl sm:bg-[#111215]/38 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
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

        {/* Clean 4-Chapter Scene Indicator Synced to Scroll & Idle Auto-Switch */}
        <div className="flex flex-col gap-2.5 border-t border-white/15 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-4">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 sm:flex sm:items-center sm:gap-8">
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
                      className={`font-mono text-[9.5px] transition-colors sm:text-[11px] ${
                        isActive ? "text-[#edd37e]" : "text-white/45"
                      }`}
                    >
                      {scene.index}
                    </span>
                    <span
                      className={`truncate font-medium transition-colors ${
                        isActive ? "text-white" : "text-white/55 hover:text-white/80"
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
    </section>
  );
}
