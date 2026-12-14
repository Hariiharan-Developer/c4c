import { MessageCircle, PhoneCall } from "lucide-react";
import { heroData } from "@/assets";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildTelLink } from "@/lib/phone";
import { buildGenericWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const hasVideo = Boolean(heroData.heroVideo);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy pt-12 pb-24 text-white sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-36"
    >
      {/* Background Video + Reduced-Motion Fallback */}
      {hasVideo && (
        <>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroData.heroImage || undefined}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          >
            <source src={heroData.heroVideo} type="video/mp4" />
          </video>

          {heroData.heroImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={heroData.heroImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none hidden h-full w-full object-cover motion-reduce:block"
            />
          )}

          {/* Layered cinematic navy + primary gradient scrim for AA/AAA text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/65"
          />
        </>
      )}

      {/* Primary blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-secondary/15 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-up lg:col-span-7">
            {/* <Badge variant="navy" className="mb-4 backdrop-blur-sm">
              {heroData.badge}
            </Badge> */}

            <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {heroData.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {heroData.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={buildGenericWhatsAppLink("Hero CTA")}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                {heroData.primaryCtaLabel}
              </Button>

              <Button
                href={buildTelLink()}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
                {heroData.secondaryCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
