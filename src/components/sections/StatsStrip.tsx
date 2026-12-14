import { statsData } from "@/assets";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { StatIcon } from "@/components/ui/StatIcon";

export function StatsStrip() {
  const stripStats = statsData.filter((stat) => stat.showInStrip);

  return (
    <section aria-label="Service statistics" className="bg-background pb-14 sm:pb-16">
      <Container>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stripStats.map((stat) => (
            <Card key={stat.id} hoverLift className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue text-primary">
                  <StatIcon name={stat.icon} className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 text-xl font-extrabold tracking-tight text-heading sm:text-3xl">
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <div className="mt-1 text-sm font-semibold text-heading">
                {stat.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {stat.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
