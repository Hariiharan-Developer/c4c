import { Award, Clock, Leaf, ShieldCheck } from "lucide-react";
import { aboutData, statsData } from "@/assets";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatIcon } from "@/components/ui/StatIcon";
import type { TrustBadge } from "@/types";

function renderTrustIcon(icon: TrustBadge["icon"]) {
  const cls = "h-5 w-5 text-primary";
  switch (icon) {
    case "shield-check":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "award":
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  const aboutStats = statsData.filter((s) => s.showInAbout);

  return (
    <section id="about" className="bg-light-blue py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              eyebrow={aboutData.eyebrow}
              title={aboutData.title}
              align="left"
            />
            <p className="mt-4 text-base leading-relaxed text-body">
              {aboutData.story}
            </p>

            <Card className="mt-6 p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-primary">
                {aboutData.missionTitle}
              </h3>
              <p className="mt-1.5 text-base font-medium leading-relaxed text-heading">
                {aboutData.mission}
              </p>
            </Card>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {aboutData.trustBadges.map((badge) => (
                <Card key={badge.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-blue">
                      {renderTrustIcon(badge.icon)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-heading">
                        {badge.label}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-body">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ImagePlaceholder
                src={aboutData.teamImage}
                alt={aboutData.teamImageAlt}
                label={aboutData.teamImageLabel}
                aspectRatio="4/3"
                icon="users"
              />
              <ImagePlaceholder
                src={aboutData.workImage}
                alt={aboutData.workImageAlt}
                label={aboutData.workImageLabel}
                aspectRatio="4/3"
                icon="sparkles"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {aboutStats.map((stat) => (
                <Card key={stat.id} className="p-4">
                  <div className="flex items-center gap-2 text-primary">
                    <StatIcon name={stat.icon} className="h-4 w-4" />
                    <span className="text-xs font-semibold text-muted">
                      {stat.label}
                    </span>
                  </div>
                  <div className="mt-2 text-xl font-extrabold text-heading sm:text-2xl">
                    <CountUp
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
