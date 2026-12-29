"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BRAND_PROFILE, CORE_SERVICES } from "@/data/navigation";
import { useGuest } from "@/components/providers/GuestProvider";
import {
  fetchHeroFrameBlob,
  getHeroFrameConfig,
  isMobileHeroViewport,
} from "@/lib/heroFrameStore";

// 5 vertical curtain panels with staggered opening delays (center-first cascade)
const CURTAIN_DELAYS = [0.16, 0.08, 0.0, 0.12, 0.22];
// Minimum cached frames before lifting curtain so Hero opens crisp & never blank
const MIN_READY_FRAMES = 12;

// Slow, unhurried luxury cinema pacing
const IDLE_ADVANCE_MS = 6500;
const INTRO_BEAT_MS = 4800;
const SERVICES_MIN_HOLD_MS = 5200;
const READY_GRACE_MS = 550;

type WelcomeStep = "name" | "intro" | "services";

export function Preloader() {
  const { guestName, ready, saveGuest, markEntered } = useGuest();

  const [step, setStep] = useState<WelcomeStep>("name");
  const [nameInput, setNameInput] = useState("");
  const [activeGuestName, setActiveGuestName] = useState("");
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [waitingToOpen, setWaitingToOpen] = useState(false);
  const [servicesHoldComplete, setServicesHoldComplete] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const [seededFromStorage, setSeededFromStorage] = useState(false);
  const [idleResetKey, setIdleResetKey] = useState(0);

  const loadedCountRef = useRef(0);
  const totalFramesRef = useRef(213);
  const exitStartedRef = useRef(false);
  const unlockScrollRef = useRef<(() => void) | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Seed saved name silently once hydrated
  useEffect(() => {
    if (!ready || seededFromStorage) return;
    setNameInput(guestName);
    setActiveGuestName(guestName);
    setSeededFromStorage(true);
  }, [ready, seededFromStorage, guestName]);

  const startCurtainExit = () => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setWaitingToOpen(false);
    setExiting(true);
    unlockScrollRef.current?.();
    setTimeout(() => {
      setUnmounted(true);
    }, 1300);
  };

  const requestOpenCurtain = () => {
    const minNeeded = Math.min(MIN_READY_FRAMES, totalFramesRef.current);
    if (loadedCountRef.current >= minNeeded) {
      startCurtainExit();
    } else {
      setWaitingToOpen(true);
    }
  };

  // Start background hero frame preloading immediately on mount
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
    unlockScrollRef.current = unlockScroll;

    let completed = 0;
    let nextIdx = 0;
    const isMobile = isMobileHeroViewport();
    const { totalFrames } = getHeroFrameConfig(isMobile);
    totalFramesRef.current = totalFrames;
    const concurrency = isMobile ? 4 : 10;

    const preloadNext = async () => {
      while (!cancelled && nextIdx < totalFrames) {
        const idx = nextIdx++;
        try {
          await fetchHeroFrameBlob(idx, isMobile);
        } catch {
          // Do not stall preloading if a single frame errors
        } finally {
          if (!cancelled) {
            completed += 1;
            loadedCountRef.current = completed;
            setLoadedCount(completed);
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
    });

    return () => {
      cancelled = true;
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      unlockScroll();
    };
  }, []);

  // Open immediately once minimum frames finish if visitor explicitly clicked Skip
  useEffect(() => {
    if (!waitingToOpen || exitStartedRef.current) return;
    const minNeeded = Math.min(MIN_READY_FRAMES, totalFramesRef.current);
    if (loadedCount >= minNeeded || progress >= 100) {
      startCurtainExit();
    }
  }, [waitingToOpen, loadedCount, progress]);

  // Wait on Beat 03 until BOTH the minimum reading hold AND 100% of frames are loaded
  useEffect(() => {
    if (!servicesHoldComplete || progress < 100 || exitStartedRef.current) return;
    const t = setTimeout(() => {
      startCurtainExit();
    }, READY_GRACE_MS);
    return () => clearTimeout(t);
  }, [servicesHoldComplete, progress]);

  // Beat 0: auto-advance smoothly after calm inactivity
  useEffect(() => {
    if (!ready || step !== "name" || exiting) return;
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      const cleaned = nameInput.trim();
      setActiveGuestName(cleaned);
      saveGuest(cleaned, "");
      setStep("intro");
    }, IDLE_ADVANCE_MS);

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [ready, step, exiting, idleResetKey, nameInput, saveGuest]);

  // Beat 1 -> Beat 2 (minimum reading hold before checking 100% frame readiness)
  useEffect(() => {
    if (exiting) return;
    if (step === "intro") {
      const t = setTimeout(() => {
        setStep("services");
      }, INTRO_BEAT_MS);
      return () => clearTimeout(t);
    }
    if (step === "services") {
      const t = setTimeout(() => {
        setServicesHoldComplete(true);
      }, SERVICES_MIN_HOLD_MS);
      return () => clearTimeout(t);
    }
  }, [step, exiting]);

  const handleNameSubmit = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    const cleaned = nameInput.trim();
    setActiveGuestName(cleaned);
    saveGuest(cleaned, "");
    setStep("intro");
  };

  const handleSkip = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    markEntered();
    requestOpenCurtain();
  };

  if (unmounted) return null;

  const formattedProgress = String(progress).padStart(2, "0");
  const stepIndex = step === "name" ? "01" : step === "intro" ? "02" : "03";
  const displayName = activeGuestName.trim();

  return (
    <div
      aria-label={`Welcome to ${BRAND_PROFILE.name}`}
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
              duration: 1.0,
              delay: exiting ? 0.16 + delay : 0,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="h-full w-full border-r border-white/[0.04] bg-[#111215] last:border-r-0 will-change-transform"
          />
        ))}
      </div>

      {/* Slow, Minimalist Swiss Editorial Welcome Sequence */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute inset-0 z-10 flex flex-col justify-between px-6 py-7 sm:px-10 sm:py-9"
      >
        {/* Top Architectural Rail */}
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-white/[0.08] pb-4">
          <img
            src="/images/tissora-logo.png"
            alt={BRAND_PROFILE.name}
            className="h-6 w-auto object-contain sm:h-7"
          />

          <button
            type="button"
            onClick={handleSkip}
            className="group inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/45 transition-colors hover:text-[#edd37e]"
          >
            <span>Skip</span>
            <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Center Minimalist Stage */}
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
              {step === "name" && (
                <motion.form
                  key="step-name"
                  onSubmit={handleNameSubmit}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full max-w-md flex-col items-center"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#edd37e]/85">
                    01 &nbsp;&mdash;&nbsp; Welcome
                  </p>

                  <h1 className="mt-5 font-[family-name:var(--font-serif)] text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl">
                    Enter your{" "}
                    <span className="text-gold-metallic italic font-semibold">
                      name
                    </span>
                  </h1>

                  <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-white/35">
                    Optional
                  </p>

                  <div className="mt-10 w-full max-w-xs">
                    <label htmlFor="welcome-name" className="sr-only">
                      Your name (optional)
                    </label>
                    <input
                      id="welcome-name"
                      type="text"
                      autoComplete="given-name"
                      maxLength={40}
                      value={nameInput}
                      onFocus={() => setIdleResetKey((k) => k + 1)}
                      onChange={(e) => {
                        setNameInput(e.target.value);
                        setIdleResetKey((k) => k + 1);
                      }}
                      placeholder="Type here"
                      className="w-full border-b border-white/22 bg-transparent pb-3 text-center font-[family-name:var(--font-serif)] text-2xl tracking-wide text-white placeholder:font-[family-name:var(--font-sans)] placeholder:text-[11px] placeholder:uppercase placeholder:tracking-[0.28em] placeholder:text-white/25 transition-colors focus:border-[#e0b95a] focus:outline-none sm:text-[1.75rem]"
                    />

                    {/* Subtle 4-second inactivity hairline indicator */}
                    <div className="mt-3 h-px w-full overflow-hidden bg-transparent">
                      <motion.div
                        key={`idle-${idleResetKey}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: IDLE_ADVANCE_MS / 1000, ease: "linear" }}
                        className="h-full w-full origin-left bg-[#e0b95a]/45"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="group mt-10 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#edd37e] transition-opacity hover:opacity-80"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </motion.form>
              )}

              {step === "intro" && (
                <motion.div
                  key="step-intro"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center px-2"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-white/45">
                    02 &nbsp;&mdash;&nbsp; Introduction
                  </p>

                  <h1 className="mt-6 font-[family-name:var(--font-serif)] text-5xl font-medium leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {displayName ? (
                      <>
                        Hi,{" "}
                        <span className="text-gold-metallic italic font-semibold">
                          {displayName}.
                        </span>
                      </>
                    ) : (
                      <span className="text-gold-metallic italic font-semibold">
                        Welcome.
                      </span>
                    )}
                  </h1>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="my-7 h-px w-16 bg-[#e0b95a]/55"
                  />

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="text-sm font-medium uppercase tracking-[0.32em] text-white/90 sm:text-base"
                  >
                    We are {BRAND_PROFILE.name}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.85, ease: "easeOut" }}
                    className="mt-4 font-[family-name:var(--font-serif)] text-lg italic text-white/55 sm:text-xl"
                  >
                    {BRAND_PROFILE.tagline}
                  </motion.p>
                </motion.div>
              )}

              {step === "services" && (
                <motion.div
                  key="step-services"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full flex-col items-center px-2"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-white/45">
                    03 &nbsp;&mdash;&nbsp; Our Services
                  </p>

                  <div className="mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-4">
                    {CORE_SERVICES.map((service, idx) => (
                      <motion.span
                        key={service.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.75,
                          delay: 0.2 + idx * 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-flex items-center gap-4 font-[family-name:var(--font-serif)] text-xl font-medium text-white/90 sm:gap-6 sm:text-2xl lg:text-[1.7rem]"
                      >
                        <span>{service.label}</span>
                        {idx < CORE_SERVICES.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-[#e0b95a]/55"
                          />
                        )}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.85, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
                    className="my-8 h-px w-16 bg-[#e0b95a]/55"
                  />

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 2.45, ease: [0.22, 1, 0.36, 1] }}
                    className="font-[family-name:var(--font-serif)] text-2xl italic font-medium text-[#edd37e] sm:text-3xl"
                  >
                    {displayName
                      ? `Welcome, ${displayName}.`
                      : "Welcome to our world."}
                  </motion.p>

                  {/* Calm Loading Status — Holds Beat 03 Until All Frames Reach 100% */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 2.9 }}
                    className="mt-7 flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-white/50"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-[#e0b95a] ${
                        progress < 100 ? "animate-pulse" : ""
                      }`}
                    />
                    <span>
                      {progress < 100
                        ? `Hold on — curating your experience · ${formattedProgress}%`
                        : "Your experience is ready"}
                    </span>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>

        {/* Bottom Architectural Progress Rail */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
            <span>{stepIndex} / 03</span>
            <span className="tabular-nums text-[#edd37e]/85">
              {progress >= 100 ? "Ready" : `${formattedProgress}%`}
            </span>
          </div>
          <div className="h-[1.5px] w-full overflow-hidden bg-white/[0.08]">
            <div
              className="bg-gold-metallic h-full w-full origin-left transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
