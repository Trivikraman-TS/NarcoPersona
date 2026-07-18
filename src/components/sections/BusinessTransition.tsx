"use client";

import { useState } from "react";
import { Server, ShieldAlert, Cpu, DollarSign, Cloud, Heart, RefreshCw, Zap } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface BusinessItem {
  label: string;
  legacy: string;
  cloud: string;
  icon: any;
}

const TRANSITION_ITEMS: BusinessItem[] = [
  {
    label: "Compute Architecture",
    legacy: "On-Premises Server Racks",
    cloud: "Elastic Cloud Instances",
    icon: Server
  },
  {
    label: "Capital Investment",
    legacy: "Heavy Upfront Capex",
    cloud: "Predictable Opex Subscription",
    icon: DollarSign
  },
  {
    label: "Maintenance Overhead",
    legacy: "Dedicated Local IT Teams",
    cloud: "Automated Platform Updates",
    icon: RefreshCw
  },
  {
    label: "Security & Redundancy",
    legacy: "Manual local backup grids",
    cloud: "Multi-Region Failovers",
    icon: ShieldAlert
  },
  {
    label: "Processing Speed",
    legacy: "Hardware batch limits",
    cloud: "Continuous stream parsing",
    icon: Zap
  }
];

export default function BusinessTransition() {
  const [isCloudActive, setIsCloudActive] = useState(true);

  const toggleModel = () => {
    audioSynth.playPrinterHum();
    setIsCloudActive(!isCloudActive);
  };

  return (
    <section 
      id="business-transition-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#040815] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Model Switcher and Messaging */}
        <div className="lg:col-span-5 flex flex-col text-left">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            06 / INFRASTRUCTURE & ROI
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-6">
            Modern Infrastructure, Simplified.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed mb-8">
            Transition from heavy, high-maintenance hardware arrays to a scalable clinical cloud platform. Reduce capital investment and operational overhead while unlocking secure, real-time intelligence.
          </p>

          {/* Model Toggle Button */}
          <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 p-2 w-fit">
            <button
              onClick={() => { if (isCloudActive) toggleModel(); }}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-ibm-plex cursor-pointer transition-all duration-300 ${
                !isCloudActive 
                  ? "bg-slate-800 text-slate-200 border border-slate-700" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Legacy On-Premise
            </button>
            <button
              onClick={() => { if (!isCloudActive) toggleModel(); }}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-ibm-plex cursor-pointer transition-all duration-300 ${
                isCloudActive 
                  ? "bg-cyan-950/40 text-cyan-400 border border-cyan-500/20" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Narco Cloud Core
            </button>
          </div>
        </div>

        {/* Right Column: Comparative Grid Matrix */}
        <div className="lg:col-span-7">
          <div className="border border-slate-800 bg-[#070b13] p-6 flex flex-col gap-6 text-left relative">
            
            {/* Background Graphic representing Server vs Cloud */}
            <div className="absolute right-6 top-6 text-slate-800 opacity-20 pointer-events-none">
              {isCloudActive ? <Cloud className="w-16 h-16" /> : <Server className="w-16 h-16" />}
            </div>

            <h3 className="text-xs uppercase tracking-wider font-ibm-plex text-slate-400 font-semibold border-b border-slate-800 pb-3">
              Comparative Analysis Matrix
            </h3>

            {/* List items with dynamic transitions */}
            <div className="flex flex-col gap-4">
              {TRANSITION_ITEMS.map((item) => {
                const IconComp = item.icon;
                return (
                  <div 
                    key={item.label}
                    className="flex justify-between items-center py-2.5 border-b border-slate-800/40 last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 border border-slate-850 text-slate-500 bg-slate-950/40">
                        <IconComp className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs text-slate-400 font-medium">
                        {item.label}
                      </span>
                    </div>

                    <div className="text-right">
                      {isCloudActive ? (
                        <span className="text-xs font-semibold text-cyan-400 font-mono tracking-wide">
                          {item.cloud}
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500 font-mono tracking-wide">
                          {item.legacy}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Financial ROI callout */}
            <div className="mt-4 bg-[#090f1d] border border-slate-850 p-4 flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-500">ESTIMATED CAPITAL REDUCTION:</span>
              {isCloudActive ? (
                <span className="text-emerald-400 font-bold text-xs">✓ UP TO 62% SAVINGS</span>
              ) : (
                <span className="text-slate-500 text-xs">0% SAVINGS</span>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
