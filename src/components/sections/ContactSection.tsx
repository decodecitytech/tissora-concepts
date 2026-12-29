"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND_PROFILE, CORE_SERVICES } from "@/data/navigation";
import { useGuest } from "@/components/providers/GuestProvider";

const OCCASION_SERVICE_MAP: Record<string, string> = {
  wedding: "Wedding Planning",
  corporate: "Event Production",
  social: "Wedding Décor & Design",
};

export function ContactSection() {
  const { guestName, occasion, ready } = useGuest();
  const prefilledRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Wedding Planning",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDetails, setEventDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Tastefully pre-fill name & matching service from the welcome concierge
  useEffect(() => {
    if (!ready || prefilledRef.current) return;
    if (!guestName && !occasion) return;
    prefilledRef.current = true;
    if (guestName) {
      setName((prev) => prev || guestName);
    }
    const mappedService = OCCASION_SERVICE_MAP[occasion];
    if (mappedService) {
      setSelectedServices([mappedService]);
    }
  }, [ready, guestName, occasion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Continuous background zoom only on desktop/tablet (>= 768px) to eliminate mobile scroll jank
    mm.add("(min-width: 768px)", () => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.5,
            },
          }
        );
      }

      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { y: 70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 45%",
              end: "top 5%",
              scrub: 0.5,
            },
          }
        );
      }

      if (formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { y: 140, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 35%",
              end: "bottom 92%",
              scrub: 0.55,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const inquirySummary = [
    `Hello ${BRAND_PROFILE.name},`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    phone.trim() ? `Phone: ${phone.trim()}` : null,
    selectedServices.length > 0
      ? `Services: ${selectedServices.join(", ")}`
      : null,
    eventDetails.trim() ? `Event Details: ${eventDetails.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappInquiryUrl = `https://wa.me/${BRAND_PROFILE.whatsappNumber}?text=${encodeURIComponent(inquirySummary)}`;
  const mailtoInquiryUrl = `mailto:${BRAND_PROFILE.email}?subject=${encodeURIComponent(`Event Inquiry from ${name}`)}&body=${encodeURIComponent(inquirySummary)}`;
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND_PROFILE.address)}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-[#111215] text-white"
      style={{ overflowX: "clip" }}
    >
      {/* Sticky Full-Viewport Background Layer */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/contact-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="h-full w-full object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111215]/75 via-[#111215]/45 to-[#111215]/90"
        />
      </div>

      {/* Scroll-Reveal Content Rising Above the Sticky Background */}
      <div className="relative z-10 mx-auto -mt-[45vh] max-w-7xl px-6 pb-28 lg:px-10 lg:pb-36">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Official Head Office & Pending Contact Notice */}
          <div ref={leftRef} className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3.5">
              <span className="bg-gold-metallic h-6 w-[2px]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                05 / Contact Us
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-sans)] text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Begin Your
              <span className="text-gold-metallic block font-[family-name:var(--font-serif)] italic font-semibold tracking-normal">
                Celebration.
              </span>
            </h2>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/85">
              {guestName
                ? `${guestName}, every celebration has a story. Share your occasion and preferred dates with our team in Ahmedabad.`
                : `${BRAND_PROFILE.philosophy} Share your occasion and preferred dates with our team in Ahmedabad.`}
            </p>

            <div className="mt-10 space-y-4 border-t border-white/15 pt-7">
              <div className="flex items-start gap-3.5 text-sm text-white/90">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#111215]/60 text-[#e0b95a] backdrop-blur-md">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    Head Office
                  </p>
                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-snug transition-colors hover:text-[#edd37e]"
                  >
                    {BRAND_PROFILE.address}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-white/90">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#111215]/60 text-[#e0b95a] backdrop-blur-md">
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${BRAND_PROFILE.email}`}
                    className="transition-colors hover:text-[#edd37e]"
                  >
                    {BRAND_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-white/90">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#111215]/60 text-[#e0b95a] backdrop-blur-md">
                  <Phone className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    Telephone / WhatsApp
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={`tel:${BRAND_PROFILE.phoneHref}`}
                      className="transition-colors hover:text-[#edd37e]"
                    >
                      {BRAND_PROFILE.phone}
                    </a>
                    <a
                      href={`https://wa.me/${BRAND_PROFILE.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#edd37e] underline decoration-[#e0b95a]/40 underline-offset-4 transition-colors hover:text-white"
                    >
                      <MessageCircle className="h-3 w-3" strokeWidth={1.8} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-sm text-white/90">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#111215]/60 text-[#e0b95a] backdrop-blur-md">
                  <Clock className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                    Working Hours
                  </p>
                  <p>{BRAND_PROFILE.workingHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Scroll-Reveal Frosted Form Over Sticky Image */}
          <div
            ref={formCardRef}
            className="transform-gpu rounded-2xl border border-white/15 bg-[#111215]/86 p-7 shadow-[0_32px_80px_rgba(0,0,0,0.65)] backdrop-blur-sm will-change-transform sm:p-10 md:bg-[#111215]/75 md:backdrop-blur-md lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#e0b95a]/45 bg-[#e0b95a]/15 text-[#edd37e]">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-serif)] text-3xl font-medium text-white">
                  Inquiry Ready
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#c7c4bc]">
                  Thank you, <span className="text-white">{name}</span>. Send
                  your details for{" "}
                  {selectedServices.length > 0
                    ? selectedServices.join(", ")
                    : "your upcoming event"}{" "}
                  directly to {BRAND_PROFILE.name} via WhatsApp or email.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gold-metallic inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#111215] transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoInquiryUrl}
                    className="inline-flex items-center gap-2 rounded-full border border-[#e0b95a]/50 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#edd37e] transition hover:border-[#edd37e] hover:bg-[#e0b95a]/10"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                    <span>Send via Email</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setEventDetails("");
                  }}
                  className="mt-6 rounded-full border border-white/20 px-5 py-2 text-[11px] font-semibold uppercase tracking-widest text-white/75 transition hover:border-white/40 hover:text-white"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    Select Services
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {CORE_SERVICES.map((service) => {
                      const active = selectedServices.includes(service.label);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => toggleService(service.label)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${active
                              ? "border-[#e0b95a] bg-[#e0b95a]/20 text-[#edd37e]"
                              : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                            }`}
                        >
                          {service.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder-white/35 transition focus:border-[#e0b95a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder-white/35 transition focus:border-[#e0b95a] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your contact number"
                    className="mt-2 w-full border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder-white/35 transition focus:border-[#e0b95a] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60"
                  >
                    Event Date, City &amp; Vision
                  </label>
                  <textarea
                    id="contact-details"
                    rows={3}
                    value={eventDetails}
                    onChange={(e) => setEventDetails(e.target.value)}
                    placeholder="Share your tentative date, destination or venue, guest count, and preferred aesthetic..."
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent px-1 py-2.5 text-sm text-white placeholder-white/35 transition focus:border-[#e0b95a] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-gold-metallic group inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide text-[#111215] shadow-lg transition-transform duration-200 hover:scale-[1.01] sm:w-auto"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
