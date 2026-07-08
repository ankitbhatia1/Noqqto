import { cn } from "../lib/utils";
import { 
  LayoutDashboard, 
  TrendingUp, 
  Search, 
  Sparkles, 
  FileText, 
  Activity, 
  PieChart, 
  Zap,
  Settings
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Mission Control", icon: LayoutDashboard },
  { label: "Growth Intelligence", icon: TrendingUp },
  { label: "Search Intelligence", icon: Search },
  { label: "AI Intelligence", icon: Sparkles },
  { label: "Content Intelligence", icon: FileText },
  { label: "Audit Studio", icon: Activity },
  { label: "Report Studio", icon: PieChart },
  { label: "Automation Hub", icon: Zap },
];

export function Sidebar({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) {
  return (
    <aside className="w-64 flex flex-col bg-signature text-white min-h-screen p-4 border-r border-signature/10">
      <div className="flex items-center gap-3 px-2 py-4 mb-8">
        <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center font-heading font-bold text-signature">
          N
        </div>
        <span className="font-heading font-bold text-xl tracking-tight">Noqqto</span>
      </div>
      
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            onClick={() => onTabChange(item.label)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
              activeTab === item.label
                ? "bg-white/10 text-white" 
                : "text-white/60 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/10">
        <button 
          onClick={() => onTabChange("Settings")}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
            activeTab === "Settings"
              ? "bg-white/10 text-white"
              : "text-white/60 hover:text-white hover:bg-white/5"
          )}
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  );
}
