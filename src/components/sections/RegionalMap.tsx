"use client";

import { useEffect, useState } from "react";
import { Compass, ShieldCheck } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface CityNode {
  name: string;
  x: number; // percentage width
  y: number; // percentage height
  ip: string;
}

const CITY_NODES: CityNode[] = [
  { name: "Chennai", x: 75, y: 15, ip: "10.84.1.200" },
  { name: "Coimbatore", x: 30, y: 65, ip: "10.84.4.102" },
  { name: "Madurai", x: 50, y: 80, ip: "10.84.5.15" },
  { name: "Trichy", x: 55, y: 60, ip: "10.84.6.48" },
  { name: "Salem", x: 45, y: 45, ip: "10.84.3.77" },
  { name: "Tirunelveli", x: 40, y: 92, ip: "10.84.7.12" },
  { name: "Vellore", x: 62, y: 25, ip: "10.84.2.91" },
  { name: "Thanjavur", x: 68, y: 62, ip: "10.84.8.84" }
];

export default function RegionalMap() {
  const [activeCities, setActiveCities] = useState<string[]>(["Chennai"]);

  // Sequentially illuminate nodes in the network
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCities((prev) => {
        if (prev.length === CITY_NODES.length) {
          // Restart with just Chennai
          return ["Chennai"];
        }
        // Find next city to illuminate
        const nextCity = CITY_NODES[prev.length];
        audioSynth.playMonitorBeep();
        return [...prev, nextCity.name];
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="regional-map-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#030712] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading and Scale Details */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            07 / MARKET EXPANSION
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-6">
            Scaling the Networks of Tomorrow.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed mb-8">
            Deploying clinical decision support networks across major hospital systems. From primary centers in Chennai to secondary centers in Coimbatore, Trichy, and Madurai, Narco Persona provides the digital backbone.
          </p>

          {/* Connected Network Stat Board */}
          <div className="border border-slate-800 bg-[#070b13] p-5 text-xs font-mono text-slate-400 flex flex-col gap-2">
            <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">Network Telemetry</span>
            <div className="flex justify-between">
              <span>ILLUMINATED SYSTEMS:</span>
              <span className="text-slate-200 font-bold">{activeCities.length} / 8 NODES</span>
            </div>
            <div className="flex justify-between">
              <span>LATENCY CLEARANCE:</span>
              <span className="text-emerald-400 font-bold">✓ 0.015ms</span>
            </div>
          </div>
        </div>

        {/* Right Column: Abstract SVG Network Map */}
        <div className="lg:col-span-7">
          <div className="border border-slate-800 bg-[#070b13] p-6 text-left flex flex-col gap-4 relative">
            <h3 className="text-xs uppercase tracking-wider font-ibm-plex text-slate-400 font-semibold border-b border-slate-800 pb-3">
              Tamil Nadu Clinical Node Map
            </h3>

            {/* SVG Visualizer */}
            <div className="w-full h-[400px] bg-slate-950/40 relative border border-slate-900 overflow-hidden">
              
              {/* Invisible grid pattern under map */}
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />

              {/* Render Connecting Line Grid (SVG Paths) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                {CITY_NODES.map((city, idx) => {
                  // Connect each city to Chennai and Salem (central hubs)
                  const chennai = CITY_NODES[0]; // Chennai
                  const salem = CITY_NODES[4]; // Salem
                  const isCityActive = activeCities.includes(city.name);

                  return (
                    <g key={`path-${city.name}-${idx}`}>
                      {/* Line to Chennai */}
                      <line
                        x1={`${city.x}%`}
                        y1={`${city.y}%`}
                        x2={`${chennai.x}%`}
                        y2={`${chennai.y}%`}
                        stroke={isCityActive && activeCities.includes(chennai.name) ? "#06b6d4" : "#1f2937"}
                        strokeWidth={isCityActive && activeCities.includes(chennai.name) ? 1.5 : 0.8}
                        strokeDasharray={isCityActive ? "none" : "3,3"}
                        className="transition-all duration-1000"
                      />
                      {/* Line to Salem */}
                      {city.name !== "Chennai" && (
                        <line
                          x1={`${city.x}%`}
                          y1={`${city.y}%`}
                          x2={`${salem.x}%`}
                          y2={`${salem.y}%`}
                          stroke={isCityActive && activeCities.includes(salem.name) ? "#06b6d4" : "#1f2937"}
                          strokeWidth={isCityActive && activeCities.includes(salem.name) ? 1.2 : 0.6}
                          strokeDasharray={isCityActive ? "none" : "3,3"}
                          className="transition-all duration-1000"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Render City Nodes (HTML Overlays) */}
              {CITY_NODES.map((city) => {
                const isActive = activeCities.includes(city.name);
                
                return (
                  <div
                    key={city.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 group transition-all duration-500"
                    style={{ left: `${city.x}%`, top: `${city.y}%` }}
                  >
                    {/* Node Dot */}
                    <div className="relative flex items-center justify-center">
                      {isActive && (
                        <span className="absolute w-6 h-6 rounded-full bg-cyan-500/20 animate-ping" />
                      )}
                      <div
                        className={`w-3.5 h-3.5 rounded-none border transition-all duration-500 ${
                          isActive
                            ? "bg-cyan-400 border-cyan-400 scale-110 shadow-[0_0_8px_#06b6d4]"
                            : "bg-[#070b13] border-slate-700"
                        }`}
                      />
                    </div>

                    {/* Text Label */}
                    <div className="bg-[#070b13]/90 border border-slate-900 px-2 py-0.5 pointer-events-none">
                      <span className={`block text-[9px] font-semibold tracking-wider font-mono ${
                        isActive ? "text-cyan-400" : "text-slate-500"
                      }`}>
                        {city.name.toUpperCase()}
                      </span>
                      {isActive && (
                        <span className="block text-[7px] font-mono text-slate-500">
                          {city.ip}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Map Controls */}
              <div className="absolute bottom-4 left-4 font-mono text-[9px] text-slate-500 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>GRID ORIENTATION: EAST SOUTH ASIA NODE</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
