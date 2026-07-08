/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";

export default function App() {
  const [activeTab, setActiveTab] = useState("Mission Control");

  return (
    <div className="flex min-h-screen w-full bg-background font-sans text-foreground">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "Mission Control" ? (
        <Dashboard />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-background relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-soft-blue/30 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center text-center p-12 bg-white/5 border border-signature/10 rounded-2xl backdrop-blur-sm max-w-lg">
            <h2 className="text-3xl font-heading font-bold text-signature mb-4">{activeTab}</h2>
            <p className="text-signature/60 max-w-md text-center leading-relaxed">
              This module is currently receiving live data streams. Connect your authorized data sources (like Google Search Console or Analytics) in Settings to unlock these insights.
            </p>
            <button 
              onClick={() => setActiveTab("Mission Control")}
              className="mt-8 px-6 py-2.5 bg-signature text-white rounded-full font-medium hover:bg-signature/90 transition-colors"
            >
              Return to Mission Control
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

