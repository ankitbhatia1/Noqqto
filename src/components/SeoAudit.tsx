import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Search, Globe, Smartphone, Zap, Shield, Share2, ExternalLink } from "lucide-react";
import { SeoAuditData } from "../types";

export function SeoAudit({ audit, domain }: { audit: SeoAuditData | null; domain: string }) {
  if (!audit) return null;

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-500 bg-green-500/10 border-green-500/20";
    if (grade.startsWith("B")) return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (grade.startsWith("C")) return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
    return "text-red-500 bg-red-500/10 border-red-500/20";
  };

  return (
    <Card className="col-span-full border-signature/10 shadow-sm relative overflow-hidden bg-white/70 backdrop-blur-md">
      <CardHeader className="pb-4 flex flex-row items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-gold" />
            <CardTitle className="text-xl">SEO Audit Summary</CardTitle>
          </div>
          <p className="text-sm text-signature/60 mt-1">Holistic technical SEO overview powered by SEOPtimer.</p>
        </div>
        
        {domain && (
          <a 
            href={`https://www.seoptimer.com/${domain}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-signature text-white rounded-lg text-sm font-medium hover:bg-signature/90 transition-colors"
          >
            Full SEOPtimer Report
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="col-span-2 lg:col-span-1 flex flex-col justify-center items-center p-4 bg-signature rounded-2xl text-white">
            <p className="text-sm opacity-80 uppercase tracking-widest font-bold mb-1">Score</p>
            <p className="text-4xl font-heading font-bold">{audit.overallScore}</p>
            <p className="text-xs opacity-60 mt-1">/ 100</p>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-signature/40" />
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">SEO</p>
            </div>
            <div className={`mt-auto inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xl border ${getGradeColor(audit.seoGrade)}`}>
              {audit.seoGrade}
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-signature/40" />
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">Usability</p>
            </div>
            <div className={`mt-auto inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xl border ${getGradeColor(audit.usabilityGrade)}`}>
              {audit.usabilityGrade}
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-signature/40" />
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">Performance</p>
            </div>
            <div className={`mt-auto inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xl border ${getGradeColor(audit.performanceGrade)}`}>
              {audit.performanceGrade}
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-signature/40" />
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">Social</p>
            </div>
            <div className={`mt-auto inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xl border ${getGradeColor(audit.socialGrade)}`}>
              {audit.socialGrade}
            </div>
          </div>

          <div className="flex flex-col gap-2 p-4 bg-white/50 border border-signature/5 rounded-2xl">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-signature/40" />
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 text-signature">Security</p>
            </div>
            <div className={`mt-auto inline-flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xl border ${getGradeColor(audit.securityGrade)}`}>
              {audit.securityGrade}
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-signature/10">
          {audit.onPageDetails && (
            <div>
              <h4 className="text-sm font-bold text-signature mb-3">On-Page SEO</h4>
              <ul className="space-y-2">
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Title Tag</span>
                  <span className={`font-medium ${audit.onPageDetails.titleTag === 'Pass' ? 'text-green-500' : 'text-yellow-500'}`}>{audit.onPageDetails.titleTag}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Meta Description</span>
                  <span className={`font-medium ${audit.onPageDetails.metaDescription === 'Pass' ? 'text-green-500' : 'text-yellow-500'}`}>{audit.onPageDetails.metaDescription}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">H1 Tags</span>
                  <span className={`font-medium ${audit.onPageDetails.h1Tags === 'Pass' ? 'text-green-500' : 'text-yellow-500'}`}>{audit.onPageDetails.h1Tags}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Keyword Consistency</span>
                  <span className={`font-medium ${audit.onPageDetails.keywordConsistency === 'Pass' ? 'text-green-500' : 'text-yellow-500'}`}>{audit.onPageDetails.keywordConsistency}</span>
                </li>
              </ul>
            </div>
          )}

          {audit.links && (
            <div>
              <h4 className="text-sm font-bold text-signature mb-3">Backlink Profile</h4>
              <ul className="space-y-2">
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Total Backlinks</span>
                  <span className="font-medium text-signature">{audit.links.backlinks.toLocaleString()}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Referring Domains</span>
                  <span className="font-medium text-signature">{audit.links.referringDomains.toLocaleString()}</span>
                </li>
              </ul>
            </div>
          )}

          {audit.usabilityDetails && (
            <div>
              <h4 className="text-sm font-bold text-signature mb-3">Usability Insights</h4>
              <ul className="space-y-2">
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Mobile Friendly</span>
                  <span className={`font-medium ${audit.usabilityDetails.mobileFriendly === 'Yes' ? 'text-green-500' : 'text-red-500'}`}>{audit.usabilityDetails.mobileFriendly}</span>
                </li>
                <li className="flex items-center justify-between text-sm">
                  <span className="text-signature/70">Touch Screen Readiness</span>
                  <span className={`font-medium ${audit.usabilityDetails.touchScreenReadiness === 'Pass' ? 'text-green-500' : 'text-yellow-500'}`}>{audit.usabilityDetails.touchScreenReadiness}</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
