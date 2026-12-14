import { CheckCircle2, ClipboardCheck, Droplets, Info, PackageCheck, Zap } from "lucide-react";
import { requirementsData } from "@/assets";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaterSavedCard } from "./WaterSavedCard";

export function RequirementsSection() {
  return (
    <section id="requirements" className="bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={requirementsData.eyebrow}
          title={requirementsData.title}
          subtitle={requirementsData.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {requirementsData.customerProvides.map((item) => (
            <Card key={item.id} hoverLift className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-light-blue text-primary">
                  {item.icon === "droplets" ? (
                    <Droplets className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Zap className="h-6 w-6" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Customer Provides
                  </span>
                  <h3 className="mt-0.5 text-xl font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-heading">
                    {item.description}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {item.detail}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <div className="flex items-center gap-2.5">
              <PackageCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="text-lg font-bold text-heading">
                {requirementsData.weBringTitle}
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {requirementsData.weBringItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-body"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="flex flex-col justify-between gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="text-lg font-bold text-heading">
                  {requirementsData.checklistTitle}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {requirementsData.checklistItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-body"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-primary/30 bg-light-blue p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h4 className="text-sm font-bold text-heading">
                    {requirementsData.noteCardTitle}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    {requirementsData.noteCardText}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-6">
          <WaterSavedCard />
        </div>
      </Container>
    </section>
  );
}
