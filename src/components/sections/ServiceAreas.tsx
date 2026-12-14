import { MapPin } from "lucide-react";
import { areasData, statsData } from "@/assets";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceAreas() {
  const areasStat = statsData.find((s) => s.id === "areas-served");
  const activeAreas = areasData.areas.filter((a) => a.active);

  return (
    <section id="areas" className="bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={areasData.eyebrow}
          title={areasData.title}
          subtitle={areasData.subtitle}
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <Card className="p-3">
              <ImagePlaceholder
                src={areasData.mapImage}
                alt={areasData.mapImageAlt}
                label={areasData.mapImageLabel}
                aspectRatio="4/3"
                icon="map"
              />
            </Card>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h3 className="text-lg font-bold text-heading">
                    Active Doorstep Zones
                  </h3>
                  <p className="text-xs text-body">
                    Don&apos;t see your locality? Message us on WhatsApp—we expand weekly.
                  </p>
                </div>
                {areasStat && (
                  <Badge variant="primary" className="px-3.5 py-1.5 text-sm">
                    <CountUp
                      value={areasStat.value}
                      prefix={areasStat.prefix}
                      suffix={areasStat.suffix}
                    />{" "}
                    {areasStat.label}
                  </Badge>
                )}
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {activeAreas.map((area) => (
                  <li
                    key={area.id}
                    className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-heading sm:text-sm"
                  >
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area.name}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
