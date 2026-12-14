"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, PhoneCall } from "lucide-react";
import { assetImages, navData, siteConfig } from "@/assets";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ANALYTICS_EVENTS } from "@/constants";
import { buildTelLink } from "@/lib/phone";
import { trackEvent } from "@/lib/utils";
import { buildGenericWhatsAppLink } from "@/lib/whatsapp";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 shadow-sm backdrop-blur-md">
        <Container>
          <div className="flex h-16 min-w-0 items-center justify-between gap-3 sm:h-18 sm:gap-4">
            <a
              href="#home"
              className="inline-flex max-w-[140px] min-w-0 shrink-0 items-center rounded-xl bg-card py-1 sm:max-w-[200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {assetImages.logo ? (
                <Image
                  src={assetImages.logo}
                  alt={`${siteConfig.displayName} logo`}
                  width={970}
                  height={393}
                  priority
                  unoptimized
                  className="h-9 w-auto object-contain sm:h-11"
                />
              ) : (
                <span className="truncate text-base font-extrabold tracking-tight text-heading sm:text-lg">
                  {siteConfig.displayName}
                </span>
              )}
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 xl:gap-2 lg:flex">
              {navData.headerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-heading transition-colors hover:bg-light-blue hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              <Button
                href={buildTelLink()}
                variant="primary"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() =>
                  trackEvent(ANALYTICS_EVENTS.CALL_CLICK, { source: "header" })
                }
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
              </Button>

              <Button
                href={buildGenericWhatsAppLink("Header Book Now")}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="sm"
                onClick={() =>
                  trackEvent(ANALYTICS_EVENTS.WHATSAPP_CLICK, { source: "header" })
                }
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book Now</span>
              </Button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-border bg-background text-heading hover:bg-light-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
