import { useState } from "react";
import { Header } from "./Header";
import { MetricCard } from "./MetricCard";
import { TodayMissions } from "./Missions";
import { TrendChart } from "./TrendChart";
import { CoreWebVitals } from "./CoreWebVitals";
import { SeoAudit } from "./SeoAudit";
import { LiveAudit } from "./LiveAudit";
import { WebVitals, SeoAuditData, LiveAuditData } from "../types";

const DEFAULT_METRICS = [
  { label: "Growth Score", value: 84, trend: 12, suffix: "/100" },
  { label: "Website Health", value: 92, trend: 4, suffix: "%" },
  { label: "AI Visibility", value: 68, trend: 24, suffix: "%" },
  { label: "Revenue Opportunity", value: 124, trend: -2, prefix: "$", suffix: "k" },
];

const DEFAULT_MISSIONS = [
  {
    id: "m1",
    title: "Optimize 'Enterprise AI Pricing' page for AEO",
    impact: "High" as const,
    difficulty: "Medium" as const,
    status: "Pending" as const,
    timeEstimate: "2 hours",
  },
  {
    id: "m2",
    title: "Resolve 14 broken internal links in Resource Center",
    impact: "Medium" as const,
    difficulty: "Low" as const,
    status: "In Progress" as const,
    timeEstimate: "45 mins",
  },
  {
    id: "m3",
    title: "Update Schema Markup on top 5 converting blogs",
    impact: "High" as const,
    difficulty: "Low" as const,
    status: "Pending" as const,
    timeEstimate: "1 hour",
  }
];

const DEFAULT_TRENDS = [
  { name: "Jan", traffic: 4000, ai: 2400 },
  { name: "Feb", traffic: 4500, ai: 2800 },
  { name: "Mar", traffic: 4200, ai: 3100 },
  { name: "Apr", traffic: 5100, ai: 3800 },
  { name: "May", traffic: 6000, ai: 4200 },
  { name: "Jun", traffic: 6800, ai: 5100 },
  { name: "Jul", traffic: 7500, ai: 5900 },
];

const DEFAULT_BRIEF = "Traffic is up 12% following the implementation of the new Schema Markup. The AI Visibility score has grown significantly due to our recent optimization of entity relationships. The next most profitable action is to address the AEO gaps on the Enterprise Pricing page, which has a projected revenue impact of $12k this quarter.";

export function Dashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const [currentDomain, setCurrentDomain] = useState("");
  const [metrics, setMetrics] = useState(DEFAULT_METRICS);
  const [missions, setMissions] = useState(DEFAULT_MISSIONS);
  const [trends, setTrends] = useState(DEFAULT_TRENDS);
  const [brief, setBrief] = useState(DEFAULT_BRIEF);
  const [webVitals, setWebVitals] = useState<WebVitals | null>(null);
  const [seoAudit, setSeoAudit] = useState<SeoAuditData | null>(null);
  const [liveAudit, setLiveAudit] = useState<LiveAuditData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (domain: string) => {
    setIsLoading(true);
    setCurrentDomain(domain);
    setError(null);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze domain");
      }

      const healthScore = data.vitals ? data.vitals.score : data.metrics.healthScore.value;

      setMetrics([
        { label: "Growth Score", value: data.metrics.growthScore.value, trend: data.metrics.growthScore.trend, suffix: "/100" },
        { label: "Website Health", value: healthScore, trend: data.metrics.healthScore.trend, suffix: "%" },
        { label: "AI Visibility", value: data.metrics.aiVisibility.value, trend: data.metrics.aiVisibility.trend, suffix: "%" },
        { label: "Revenue Opportunity", value: data.metrics.revenueOpportunity.value, trend: data.metrics.revenueOpportunity.trend, prefix: "$", suffix: "k" },
      ]);
      setMissions(data.missions);
      setTrends(data.trends);
      setSeoAudit(data.seoAudit || null);
      setLiveAudit(data.liveAudit || null);
      setBrief(data.executiveBrief);
      setWebVitals(data.vitals || null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-soft-blue/30 rounded-full blur-[100px] pointer-events-none" />
      
      <Header onAnalyze={handleAnalyze} isLoading={isLoading} />
      
      <main className="flex-1 overflow-y-auto p-8 relative z-10">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 text-sm">
              {error}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, i) => (
               <MetricCard key={i} metric={metric} featured={i === 0} />
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
            <TodayMissions missions={missions} />
            <TrendChart data={trends} />
            {webVitals && <CoreWebVitals vitals={webVitals} />}
            {seoAudit && currentDomain && <SeoAudit audit={seoAudit} domain={currentDomain} />}
            {liveAudit && <LiveAudit audit={liveAudit} />}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-signature/10 shadow-sm flex flex-col h-full">
               <h3 className="text-xl font-heading font-bold text-signature mb-4">Competitor Intelligence</h3>
               <div className="flex-1 flex items-center justify-center border-2 border-dashed border-signature/10 rounded-xl p-8">
                  <div className="text-center">
                    <p className="text-signature/60 mb-2">Connect Google Search Console to unlock competitor analysis.</p>
                    <button className="text-sm font-medium text-signature hover:text-gold transition-colors">Connect Data Source &rarr;</button>
                  </div>
               </div>
            </div>
            
            <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-signature/10 shadow-sm flex flex-col h-full">
               <h3 className="text-xl font-heading font-bold text-signature mb-4">Top AI Keywords</h3>
               <div className="flex-1 flex items-center justify-center border-2 border-dashed border-signature/10 rounded-xl p-8">
                  <div className="text-center">
                    <p className="text-signature/60 mb-2">Sync your content to discover highest-converting entities.</p>
                    <button className="text-sm font-medium text-signature hover:text-gold transition-colors">Start Sync &rarr;</button>
                  </div>
               </div>
            </div>
          </div>

          {/* AI Executive Brief */}
          <div className="bg-signature text-white rounded-2xl p-8 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <div className="flex items-start gap-6 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-heading font-bold text-white">AI Executive Brief</h3>
                <p className="text-white/70 leading-relaxed max-w-4xl">
                  {brief}
                </p>
                <div className="pt-2 flex gap-3">
                  <button className="px-4 py-2 bg-gold text-signature font-medium rounded-lg text-sm hover:bg-gold/90 transition-colors">Generate Full Report</button>
                  <button className="px-4 py-2 bg-white/10 text-white font-medium rounded-lg text-sm hover:bg-white/20 transition-colors">Ask Consultant</button>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder for Growth Canvas */}
          <div className="w-full h-80 rounded-2xl border border-signature/10 bg-white/70 backdrop-blur-md shadow-sm flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-signature/5 via-background to-background pointer-events-none" />
            <h3 className="text-2xl font-heading font-bold text-signature mb-2 relative z-10">Growth Canvas</h3>
            <p className="text-signature/60 max-w-md text-center relative z-10">The interactive neural network of your website's performance is initializing. Connecting AI insights with revenue data...</p>
            <div className="mt-6 px-6 py-2 bg-signature text-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 relative z-10 cursor-pointer shadow-lg shadow-signature/20">
              Launch Interactive Canvas
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
}
