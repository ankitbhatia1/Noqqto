import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Activity, FastForward, Layout, MousePointerClick } from "lucide-react";
import { WebVitals } from "../types";

export function CoreWebVitals({ vitals }: { vitals: WebVitals | null }) {
  if (!vitals) return null;

  return (
    <Card className="col-span-full border-signature/10 shadow-sm relative overflow-hidden bg-white/70 backdrop-blur-md">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-gold" />
          <CardTitle className="text-xl">Core Web Vitals</CardTitle>
        </div>
        <p className="text-sm text-signature/60 mt-1">Real-world performance metrics from Google PageSpeed Insights.</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl hover:border-gold/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-signature/5 rounded-lg text-signature">
                <FastForward className="w-4 h-4" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">LCP</p>
            </div>
            <div>
              <p className="font-semibold text-xl text-signature">{vitals.lcp}</p>
              <p className="text-[10px] text-signature/40">Largest Contentful Paint</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl hover:border-gold/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-signature/5 rounded-lg text-signature">
                <Layout className="w-4 h-4" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">CLS</p>
            </div>
            <div>
              <p className="font-semibold text-xl text-signature">{vitals.cls}</p>
              <p className="text-[10px] text-signature/40">Cumulative Layout Shift</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl hover:border-gold/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-signature/5 rounded-lg text-signature">
                <MousePointerClick className="w-4 h-4" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">INP</p>
            </div>
            <div>
              <p className="font-semibold text-xl text-signature">{vitals.inp}</p>
              <p className="text-[10px] text-signature/40">Interaction to Next Paint</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl hover:border-gold/30 transition-colors">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-signature/5 rounded-lg text-signature">
                <Activity className="w-4 h-4" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">FCP</p>
            </div>
            <div>
              <p className="font-semibold text-xl text-signature">{vitals.fcp}</p>
              <p className="text-[10px] text-signature/40">First Contentful Paint</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
