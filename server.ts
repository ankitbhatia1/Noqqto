import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import * as cheerio from "cheerio";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  } else {
    console.warn("GEMINI_API_KEY is not set. API features will not work.");
  }
} catch (error) {
  console.error("Failed to initialize Gemini:", error);
}

app.post("/api/analyze", async (req, res) => {
  try {
    const { domain } = req.body;
    if (!domain) {
      return res.status(400).json({ error: "Domain is required" });
    }

    if (!ai) {
      return res.status(500).json({ error: "Gemini API key is missing. Please configure it in the settings." });
    }

    // Attempt to fetch the site's live homepage for baseline signals
    let siteData = "Could not fetch homepage directly (might be blocking requests).";
    let liveAuditData: any = null;
    
    try {
      const url = domain.startsWith("http") ? domain : `https://${domain}`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      const siteRes = await fetch(url, { signal: controller.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" } });
      clearTimeout(timeoutId);
      
      const html = await siteRes.text();
      const $ = cheerio.load(html);
      
      const title = $('title').text().trim();
      const desc = $('meta[name="description"]').attr('content')?.trim() || "";
      
      const h1Count = $('h1').length;
      const h2Count = $('h2').length;
      const h3Count = $('h3').length;
      
      const images = $('img');
      const imagesWithAlt = images.filter((i, el) => !!$(el).attr('alt')).length;
      const imagesWithoutAlt = images.length - imagesWithAlt;
      
      const links = $('a');
      let internalLinks = 0;
      let externalLinks = 0;
      
      links.each((i, el) => {
        const href = $(el).attr('href');
        if (href) {
          if (href.startsWith('http') && !href.includes(domain)) {
            externalLinks++;
          } else {
            internalLinks++;
          }
        }
      });

      const textContent = $('body').text();
      const wordCount = textContent.split(/\s+/).filter(w => w.length > 0).length;
      
      const isHttps = url.startsWith('https');
      const hasViewport = $('meta[name="viewport"]').length > 0;
      const lang = $('html').attr('lang') || 'Not specified';
      const serverHeader = siteRes.headers.get('server') || 'Hidden';
      const xPoweredBy = siteRes.headers.get('x-powered-by') || 'Hidden';
      
      liveAuditData = {
        title: { text: title, length: title.length, status: title.length >= 10 && title.length <= 60 ? 'Pass' : 'Warning' },
        description: { text: desc, length: desc.length, status: desc.length >= 50 && desc.length <= 160 ? 'Pass' : 'Warning' },
        headings: { h1: h1Count, h2: h2Count, h3: h3Count, status: h1Count === 1 ? 'Pass' : 'Warning' },
        images: { total: images.length, missingAlt: imagesWithoutAlt, status: imagesWithoutAlt === 0 ? 'Pass' : 'Warning' },
        links: { internal: internalLinks, external: externalLinks, total: links.length },
        content: { wordCount, lang },
        technical: { isHttps, hasViewport, serverHeader, xPoweredBy }
      };

      siteData = `Homepage Title: ${title}\nHomepage Description: ${desc}\nH1 Count: ${h1Count}\nWord Count: ${wordCount}`;
    } catch (e) {
      console.warn("Could not fetch domain HTML directly:", e);
    }

    // Attempt to fetch Core Web Vitals via PageSpeed Insights API
    let coreWebVitalsData = "Could not fetch Core Web Vitals data.";
    let performanceScore = null;
    let fullVitals: any = null;
    try {
      const url = domain.startsWith("http") ? domain : `https://${domain}`;
      const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&category=PERFORMANCE`;
      const psiRes = await fetch(psiUrl);
      if (psiRes.ok) {
        const psiData = await psiRes.json();
        const score = psiData?.lighthouseResult?.categories?.performance?.score;
        if (score !== undefined) {
          performanceScore = Math.round(score * 100);
          const metrics = psiData?.lighthouseResult?.audits;
          fullVitals = {
            score: performanceScore,
            lcp: metrics?.["largest-contentful-paint"]?.displayValue || "N/A",
            cls: metrics?.["cumulative-layout-shift"]?.displayValue || "N/A",
            inp: metrics?.["interactive"]?.displayValue || "N/A",
            fcp: metrics?.["first-contentful-paint"]?.displayValue || "N/A"
          };
          coreWebVitalsData = `Core Web Vitals Performance Score: ${performanceScore}/100`;
        }
      }
    } catch (e) {
      console.warn("Could not fetch PSI data:", e);
    }

    const prompt = `Analyze the domain "${domain}" and generate a realistic Growth Intelligence dashboard dataset.
You are the AI Consultant for Noqqto, an enterprise Growth Intelligence Platform.

We attempted to fetch the live homepage of "${domain}" and found:
${siteData}

We also fetched the Core Web Vitals (Google PageSpeed Insights) data:
${coreWebVitalsData}

IMPORTANT: You MUST use the Google Search tool to look up real, current information about "${domain}". Find out:
1. What the company actually does (their real product/service).
2. Any recent news, traffic estimates, market standing, or SEO/AI visibility news.
3. Their actual industry.

Based entirely on your REAL search results and the homepage/PSI data, generate the JSON response. Do not use generic placeholders.

Return ONLY valid JSON matching exactly this structure:
{
  "metrics": {
    "growthScore": { "value": number, "trend": number },
    "healthScore": { "value": ${performanceScore !== null ? performanceScore : 'number'}, "trend": number }, // USE THE CORE WEB VITALS SCORE HERE
    "aiVisibility": { "value": number, "trend": number },
    "revenueOpportunity": { "value": number, "trend": number }
  },
  "missions": [
    {
      "id": string,
      "title": string,
      "impact": "High" | "Medium" | "Low",
      "difficulty": "High" | "Medium" | "Low",
      "status": "Pending" | "In Progress" | "Completed",
      "timeEstimate": string
    }
    // Generate exactly 3 highly specific missions relevant to what you learned about the REAL company
  ],
  "trends": [
    // Generate 6 months of trend data
    { "name": string, "traffic": number, "ai": number }
  ],
  "seoAudit": {
    "overallScore": number,
    "seoGrade": "A+" | "A" | "B" | "C" | "D",
    "usabilityGrade": "A+" | "A" | "B" | "C" | "D",
    "performanceGrade": "A+" | "A" | "B" | "C" | "D",
    "socialGrade": "A+" | "A" | "B" | "C" | "D",
    "securityGrade": "A+" | "A" | "B" | "C" | "D",
    "onPageDetails": {
      "titleTag": "Pass" | "Fail" | "Warning",
      "metaDescription": "Pass" | "Fail" | "Warning",
      "h1Tags": "Pass" | "Fail" | "Warning",
      "keywordConsistency": "Pass" | "Fail" | "Warning"
    },
    "links": {
      "backlinks": number,
      "referringDomains": number
    },
    "usabilityDetails": {
      "mobileFriendly": "Yes" | "No",
      "touchScreenReadiness": "Pass" | "Fail"
    }
  },
  "executiveBrief": "A 2-3 sentence executive brief summarizing their ACTUAL market position, recent news/wins you found in your search, and the highest impact action item. Use a professional, executive tone and mention the real company name."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    let responseText = response.text;
    if (responseText.startsWith("```")) {
      const match = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (match && match[1]) {
        responseText = match[1];
      }
    }

    const data = JSON.parse(responseText);
    if (fullVitals) {
      data.vitals = fullVitals;
    }
    if (liveAuditData) {
      data.liveAudit = liveAuditData;
    }
    res.json(data);
  } catch (error: any) {
    console.error("Analysis error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze domain" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
