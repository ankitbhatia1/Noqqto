export interface Mission {
  id: string;
  title: string;
  impact: "High" | "Medium" | "Low";
  difficulty: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed";
  timeEstimate: string;
}

export interface GrowthMetric {
  label: string;
  value: number;
  trend: number;
  suffix?: string;
  prefix?: string;
}

export interface WebVitals {
  score: number;
  lcp: string;
  cls: string;
  inp: string;
  fcp: string;
}

export interface LiveAuditData {
  title: { text: string; length: number; status: string };
  description: { text: string; length: number; status: string };
  headings: { h1: number; h2: number; h3: number; status: string };
  images: { total: number; missingAlt: number; status: string };
  links: { internal: number; external: number; total: number };
  content: { wordCount: number; lang: string };
  technical: { isHttps: boolean; hasViewport: boolean; serverHeader: string; xPoweredBy: string };
}

export interface SeoAuditData {
  overallScore: number;
  seoGrade: string;
  usabilityGrade: string;
  performanceGrade: string;
  socialGrade: string;
  securityGrade: string;
  onPageDetails?: {
    titleTag: string;
    metaDescription: string;
    h1Tags: string;
    keywordConsistency: string;
  };
  links?: {
    backlinks: number;
    referringDomains: number;
  };
  usabilityDetails?: {
    mobileFriendly: string;
    touchScreenReadiness: string;
  };
}
