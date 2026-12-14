import {
  CalendarCheck,
  Camera,
  MessageCircle,
  PlugZap,
  Sparkles,
  ThumbsUp,
  UserCheck,
} from "lucide-react";
import { processData } from "@/assets";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProcessStep } from "@/types";

function renderStepIcon(icon: ProcessStep["icon"]) {
  const cls = "h-5 w-5 text-secondary";
  switch (icon) {
    case "message-circle":
      return <MessageCircle className={cls} aria-hidden="true" />;
    case "calendar-check":
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case "user-check":
      return <UserCheck className={cls} aria-hidden="true" />;
    case "plug-zap":
      return <PlugZap className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "camera":
      return <Camera className={cls} aria-hidden="true" />;
    case "thumbs-up":
      return <ThumbsUp className={cls} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-navy py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow="How It Works"
          title="From WhatsApp Booking to Spotless Finish"
          subtitle="A predictable 7-step workflow designed for complete peace of mind—from slot assignment to photo quality check."
          theme="dark"
        />

        {/* Mobile vertical timeline */}
        <ol className="relative mt-10 space-y-5 border-l-2 border-white/15 pl-6 md:hidden">
          {processData.map((step) => (
            <li key={step.stepNumber} className="relative">
              <span className="absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white ring-4 ring-navy">
                {step.stepNumber}
              </span>
              <div className="rounded-2xl border border-white/15 bg-navy-soft/80 p-4">
                <div className="flex items-center gap-2.5">
                  {renderStepIcon(step.icon)}
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Desktop & tablet grid stepper */}
        <ol className="mt-12 hidden grid-cols-2 gap-5 md:grid lg:grid-cols-4">
          {processData.map((step) => (
            <li
              key={step.stepNumber}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-navy-soft/80 p-5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-white">
                    {step.stepNumber}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    {renderStepIcon(step.icon)}
                  </div>
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
