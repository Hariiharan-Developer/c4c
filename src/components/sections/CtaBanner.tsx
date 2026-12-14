import { MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/assets";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildTelLink } from "@/lib/phone";
import { buildGenericWhatsAppLink } from "@/lib/whatsapp";

export function CtaBanner() {
  return (
    <section aria-label="Call to action" className="bg-light-blue py-14 sm:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Questions? Our team is here to help.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                Need a custom fleet quote, apartment group wash, or help picking the right package? Reach {siteConfig.displayName} directly on WhatsApp or call {siteConfig.phoneDisplay}.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                href={buildGenericWhatsAppLink("Bottom CTA Banner")}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                Chat on WhatsApp
              </Button>
              <Button
                href={buildTelLink()}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <PhoneCall className="h-5 w-5 shrink-0" aria-hidden="true" />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
