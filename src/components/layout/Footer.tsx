import Image from "next/image";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { assetImages, navData, siteConfig } from "@/assets";
import { Container } from "@/components/ui/Container";
import { buildTelLink } from "@/lib/phone";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <Container className="relative z-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a
              href="#home"
              className="inline-flex items-center rounded-xl bg-card px-3 py-1.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {assetImages.logo ? (
                <Image
                  src={assetImages.logo}
                  alt={`${siteConfig.displayName} logo`}
                  width={970}
                  height={393}
                  unoptimized
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <span className="text-xl font-extrabold tracking-tight text-heading">
                  {siteConfig.displayName}
                </span>
              )}
            </a>
            <p className="text-sm leading-relaxed text-white/75">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-primary hover:bg-primary/20 hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navData.footerQuickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Wash Packages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navData.footerServiceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={buildTelLink()} className="hover:text-white">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>
                  {siteConfig.workingHours.days}
                  <br />
                  {siteConfig.workingHours.hours} ({siteConfig.workingHours.statusLabel})
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>
                  {siteConfig.address.full}
                  <br />
                  {/* <span className="text-xs text-white/65">
                    {siteConfig.address.landmark} · {siteConfig.address.plusCode}
                  </span> */}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.displayName}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
