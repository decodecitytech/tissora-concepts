import { Instagram, Linkedin, Mail } from "lucide-react";
import { CORE_SERVICES, NAV_ITEMS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111215] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#hero" aria-label="Tissora Concepts Home">
              <img
                src="/images/tissora-logo.png"
                alt="Tissora Concepts"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#c7c4bc]">
              Premium event management, artistic event decoration, and curated
              catering services—tailored for weddings, corporate events, and
              private celebrations.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="mailto:hello@tissoraconcepts.com"
                aria-label="Email Tissora Concepts"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#e0b95a] hover:text-[#edd37e]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href="#contact"
                aria-label="Tissora Concepts Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#e0b95a] hover:text-[#edd37e]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a
                href="#contact"
                aria-label="Tissora Concepts LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#e0b95a] hover:text-[#edd37e]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e0b95a]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#edd37e]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e0b95a]">
              Core Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors hover:text-[#edd37e]"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Tissora Concepts. All rights reserved.</p>
          <p className="tracking-wide">Event Production &amp; Design</p>
        </div>
      </div>
    </footer>
  );
}
