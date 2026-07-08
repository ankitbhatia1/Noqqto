import { Mission } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { ArrowRight, CheckCircle2, Circle, Clock, Flame } from "lucide-react";
import { cn } from "../lib/utils";

export function TodayMissions({ missions }: { missions: Mission[] }) {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-xl">Today's Missions</CardTitle>
          <p className="text-sm text-signature/60 mt-1">AI-prioritized actions with highest business impact.</p>
        </div>
        <button className="text-sm font-medium text-gold hover:text-gold/80 flex items-center gap-1 transition-colors">
          View All <ArrowRight className="w-4 h-4" />
        </button>
      </CardHeader>
      <CardContent className="space-y-4">
        {missions.map((mission) => (
          <div key={mission.id} className="group flex items-start gap-4 p-4 rounded-xl border border-signature/5 hover:border-gold/30 hover:bg-gold/5 transition-all cursor-pointer">
            <div className="mt-0.5 text-signature/20 group-hover:text-gold transition-colors">
              {mission.status === "Completed" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              ) : mission.status === "In Progress" ? (
                <Clock className="w-5 h-5 text-gold" />
              ) : (
                <Circle className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-semibold text-signature leading-tight group-hover:text-signature transition-colors">{mission.title}</h4>
                <span className="text-xs font-medium text-signature/50 whitespace-nowrap pt-0.5">{mission.timeEstimate}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className={cn(
                  "inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-md",
                  mission.impact === "High" ? "bg-burgundy/10 text-burgundy" : "bg-soft-blue text-signature/70"
                )}>
                  <Flame className="w-3 h-3" /> Impact: {mission.impact}
                </span>
                <span className="text-xs text-signature/50 font-medium px-2 py-1 bg-signature/5 rounded-md">
                  Diff: {mission.difficulty}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
