import { ArrowUpRight, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { GrowthMetric } from "../types";
import { cn } from "../lib/utils";

export function MetricCard({ metric, featured }: { metric: GrowthMetric, featured?: boolean }) {
  return (
    <Card className={cn("relative overflow-hidden transition-all duration-300 hover:shadow-md", featured ? "bg-signature text-white" : "bg-white")}>
      <CardHeader className="pb-2">
        <CardTitle className={cn("text-sm font-medium", featured ? "text-white/80" : "text-signature/60")}>
          {metric.label}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className={cn("text-4xl font-bold font-numbers tracking-tight", featured ? "text-gold" : "text-signature")}>
            {metric.prefix}{metric.value}{metric.suffix}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-sm">
          <div className={cn("flex items-center gap-1 font-medium", metric.trend > 0 ? (featured ? "text-emerald-400" : "text-emerald-600") : "text-red-500")}>
            <TrendingUp className="w-4 h-4" />
            <span>{Math.abs(metric.trend)}%</span>
          </div>
          <span className={cn("text-xs", featured ? "text-white/50" : "text-signature/40")}>vs last month</span>
        </div>
      </CardContent>
      {featured && (
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <TrendingUp className="w-24 h-24 text-gold" />
        </div>
      )}
    </Card>
  );
}
