import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BRAND_PROFILE, CORE_SERVICES, NAV_ITEMS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111215] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#hero" aria-label="TISSORA CONCEPTS Home">
              <img
                src="/images/tissora-logo.png"
                alt="TISSORA CONCEPTS"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#c7c4bc]">
              {BRAND_PROFILE.category}. {BRAND_PROFILE.tagline}
            </p>
            <div className="mt-5 space-y-2.5 text-xs text-white/65">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e0b95a]"
                  strokeWidth={1.6}
                />
                <span>
                  {BRAND_PROFILE.address} &bull; {BRAND_PROFILE.experience}{" "}
                  Experience
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="h-3.5 w-3.5 shrink-0 text-[#e0b95a]"
                  strokeWidth={1.6}
                />
                <a
                  href={`tel:${BRAND_PROFILE.phoneHref}`}
                  className="transition-colors hover:text-[#edd37e]"
                >
                  {BRAND_PROFILE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-[#e0b95a]"
                  strokeWidth={1.6}
                />
                <a
                  href={`mailto:${BRAND_PROFILE.email}`}
                  className="transition-colors hover:text-[#edd37e]"
                >
                  {BRAND_PROFILE.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#e0b95a]"
                  strokeWidth={1.6}
                />
                <span>{BRAND_PROFILE.workingHours}</span>
              </p>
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
              Our Services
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
          <p>
            &copy; {BRAND_PROFILE.copyrightYear} {BRAND_PROFILE.name}. All rights
            reserved.
          </p>
          <p className="tracking-wide">{BRAND_PROFILE.altTagline}</p>
        </div>
      </div>
    </footer>
  );
}
