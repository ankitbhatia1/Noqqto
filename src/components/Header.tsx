import { Bell, Search, Loader2 } from "lucide-react";
import { useState } from "react";

export function Header({ onAnalyze, isLoading }: { onAnalyze: (domain: string) => void, isLoading: boolean }) {
  const [domain, setDomain] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (domain.trim() && !isLoading) {
      onAnalyze(domain.trim());
    }
  };

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-signature/5">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold font-heading text-signature tracking-tight">Mission Control</h1>
      </div>
      
      <div className="flex items-center gap-6">
        <form onSubmit={handleSubmit} className="flex items-center">
          <div className="relative group flex items-center">
            <Search className="w-4 h-4 text-signature/40 absolute left-3 z-10 group-focus-within:text-signature transition-colors" />
            <input 
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Enter domain (e.g. stripe.com)"
              className="w-64 bg-white/50 border border-signature/10 rounded-l-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all font-sans placeholder:text-signature/40"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={isLoading || !domain.trim()}
              className="bg-signature text-white px-4 py-2 rounded-r-full text-sm font-medium border border-signature hover:bg-signature/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 h-full"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Analyze"}
            </button>
          </div>
        </form>
        
        <button className="relative p-2 text-signature/60 hover:text-signature transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-burgundy rounded-full border border-background"></span>
        </button>
        
        <div className="w-9 h-9 rounded-full bg-signature text-white flex items-center justify-center font-medium font-heading text-sm shadow-sm ring-2 ring-white cursor-pointer shrink-0">
          JD
        </div>
      </div>
    </header>
  );
}
