import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Search, Image as ImageIcon, Link as LinkIcon, FileText, Server, AlertTriangle, CheckCircle } from "lucide-react";
import { LiveAuditData } from "../types";

export function LiveAudit({ audit }: { audit: LiveAuditData | null }) {
  if (!audit) return null;

  const StatusIcon = ({ status }: { status: string }) => {
    return status === 'Pass' ? 
      <CheckCircle className="w-4 h-4 text-green-500" /> : 
      <AlertTriangle className="w-4 h-4 text-yellow-500" />;
  };

  return (
    <Card className="col-span-full border-signature/10 shadow-sm relative overflow-hidden bg-white/70 backdrop-blur-md">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2">
          <Search className="w-5 h-5 text-gold" />
          <CardTitle className="text-xl">Live On-Page SEO Analysis</CardTitle>
        </div>
        <p className="text-sm text-signature/60 mt-1">Real-time data extracted directly from the live HTML source.</p>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Meta Data */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-signature uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4" /> Meta Tags
            </h3>
            <div className="bg-white/50 border border-signature/5 p-4 rounded-xl space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-signature/60 font-semibold">Title Tag</span>
                  <StatusIcon status={audit.title.status} />
                </div>
                <p className="text-sm font-medium text-signature truncate">{audit.title.text}</p>
                <p className="text-xs text-signature/40 mt-1">{audit.title.length} characters (Optimal: 10-60)</p>
              </div>
              <div className="h-px bg-signature/5"></div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-signature/60 font-semibold">Meta Description</span>
                  <StatusIcon status={audit.description.status} />
                </div>
                <p className="text-sm font-medium text-signature line-clamp-2">{audit.description.text}</p>
                <p className="text-xs text-signature/40 mt-1">{audit.description.length} characters (Optimal: 50-160)</p>
              </div>
            </div>
          </div>

          {/* Content Structure */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-signature uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4" /> Content Structure
            </h3>
            <div className="bg-white/50 border border-signature/5 p-4 rounded-xl space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white p-2 rounded-lg border border-signature/5">
                  <p className="text-lg font-bold text-signature">{audit.headings.h1}</p>
                  <p className="text-[10px] text-signature/60 uppercase">H1 Tags</p>
                </div>
                <div className="bg-white p-2 rounded-lg border border-signature/5">
                  <p className="text-lg font-bold text-signature">{audit.headings.h2}</p>
                  <p className="text-[10px] text-signature/60 uppercase">H2 Tags</p>
                </div>
                <div className="bg-white p-2 rounded-lg border border-signature/5">
                  <p className="text-lg font-bold text-signature">{audit.headings.h3}</p>
                  <p className="text-[10px] text-signature/60 uppercase">H3 Tags</p>
                </div>
              </div>
              <div className="h-px bg-signature/5 mt-2"></div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-sm text-signature/70">Estimated Word Count</span>
                <span className="font-bold text-signature">{audit.content.wordCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-signature/70">Language (lang attribute)</span>
                <span className="font-bold text-signature uppercase">{audit.content.lang}</span>
              </div>
            </div>
          </div>

          {/* Media & Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-signature uppercase tracking-wider flex items-center gap-2">
              <LinkIcon className="w-4 h-4" /> Media & Links
            </h3>
            <div className="bg-white/50 border border-signature/5 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-signature/40" />
                  <span className="text-sm text-signature/70">Images Missing Alt</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-signature">{audit.images.missingAlt} / {audit.images.total}</span>
                  <StatusIcon status={audit.images.status} />
                </div>
              </div>
              <div className="h-px bg-signature/5"></div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-signature/70">Internal Links</span>
                <span className="font-bold text-signature">{audit.links.internal}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-signature/70">External Links</span>
                <span className="font-bold text-signature">{audit.links.external}</span>
              </div>
            </div>
          </div>

          {/* Technical Info */}
          <div className="col-span-full md:col-span-2 lg:col-span-3 space-y-4 mt-2">
             <h3 className="text-sm font-bold text-signature uppercase tracking-wider flex items-center gap-2">
              <Server className="w-4 h-4" /> Technical Profile
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <div className="bg-white/50 border border-signature/5 p-3 rounded-xl flex items-center justify-between">
                 <span className="text-xs text-signature/70">HTTPS Secure</span>
                 <StatusIcon status={audit.technical.isHttps ? 'Pass' : 'Warning'} />
               </div>
               <div className="bg-white/50 border border-signature/5 p-3 rounded-xl flex items-center justify-between">
                 <span className="text-xs text-signature/70">Mobile Viewport</span>
                 <StatusIcon status={audit.technical.hasViewport ? 'Pass' : 'Warning'} />
               </div>
               <div className="bg-white/50 border border-signature/5 p-3 rounded-xl flex items-center justify-between">
                 <span className="text-xs text-signature/70">Server</span>
                 <span className="text-xs font-mono text-signature truncate max-w-[100px]">{audit.technical.serverHeader}</span>
               </div>
               <div className="bg-white/50 border border-signature/5 p-3 rounded-xl flex items-center justify-between">
                 <span className="text-xs text-signature/70">Tech Stack</span>
                 <span className="text-xs font-mono text-signature truncate max-w-[100px]">{audit.technical.xPoweredBy}</span>
               </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
