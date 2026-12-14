import { Droplets } from "lucide-react";
import { statsData } from "@/assets";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";

export function WaterSavedCard() {
  const waterStat = statsData.find((s) => s.id === "water-saved");
  if (!waterStat) return null;

  return (
    <Card className="border-primary/25 bg-card p-6 sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
            <Droplets className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Eco-Friendly Impact
            </span>
            <h3 className="mt-0.5 text-lg font-bold text-heading sm:text-xl">
              {waterStat.label}
            </h3>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-body">
              {waterStat.description}
            </p>
          </div>
        </div>

        <div className="shrink-0 rounded-2xl bg-light-blue px-5 py-3 text-left sm:text-right">
          <div className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
            <CountUp
              value={waterStat.value}
              prefix={waterStat.prefix}
              suffix={waterStat.suffix}
              decimals={waterStat.decimals}
            />
          </div>
          <div className="text-xs font-semibold text-heading">
            and counting
          </div>
        </div>
      </div>
    </Card>
  );
}
