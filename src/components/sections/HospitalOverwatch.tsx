"use client";

import { useEffect, useState } from "react";
import { Activity, ShieldCheck, HeartPulse, UserCheck, Stethoscope, RefreshCcw } from "lucide-react";

interface DeptStatus {
  name: string;
  metric: string;
  details: string;
  status: "nominal" | "active" | "syncing";
  icon: any;
}

export default function HospitalOverwatch() {
  const [lastSync, setLastSync] = useState("Just now");
  const [departments, setDepartments] = useState<DeptStatus[]>([
    { name: "Emergency Department", metric: "24 Patients Active", details: "Average Triage: 8m", status: "nominal", icon: Activity },
    { name: "Intensive Care Unit (ICU)", metric: "14 Beds Monitored", details: "Ventilator Stream: Safe", status: "nominal", icon: HeartPulse },
    { name: "Outpatient Clinics", metric: "148 Consultations", details: "EMR Sync Latency: 0.04s", status: "nominal", icon: Stethoscope },
    { name: "Inpatient Pharmacy", metric: "284 Orders Routed", details: "Dose Verifications: 100%", status: "nominal", icon: UserCheck },
    { name: "Clinical Laboratory", metric: "18 Panels Pending", details: "Ref Lexicon: FHIR v4", status: "nominal", icon: ShieldCheck },
    { name: "Administration Suite", metric: "3 Operational Streams", details: "Resource Utilization: 94%", status: "syncing", icon: RefreshCcw }
  ]);

  // Simulate telemetry shifting slightly over time
  useEffect(() => {
    const timer = setInterval(() => {
      setDepartments((prev) => 
        prev.map((d, index) => {
          if (index === 0) {
            return { ...d, metric: `${22 + Math.floor(Math.random() * 5)} Patients Active` };
          }
          if (index === 2) {
            return { ...d, metric: `${140 + Math.floor(Math.random() * 20)} Consultations` };
          }
          if (index === 3) {
            return { ...d, metric: `${280 + Math.floor(Math.random() * 15)} Orders Routed` };
          }
          return d;
        })
      );
      setLastSync(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="hospital-overwatch-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#030712] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            05 / HOSPITAL OVERWATCH SYSTEM
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-4">
            One Platform. Every Clinical Decision. Connected.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            As clinical prescriptions are approved, intelligence propagates across all departments automatically. The emergency ward, pharmacy, laboratory, and outpatient clinics communicate on a single, silent decision grid.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-slate-800 bg-[#070b13] divide-y md:divide-y-0 md:divide-x divide-slate-800">
          
          {departments.map((dept, index) => {
            const IconComp = dept.icon;
            
            return (
              <div 
                key={dept.name} 
                className={`p-6 flex flex-col justify-between text-left transition-all duration-300 min-h-[160px] ${
                  index >= 3 ? "md:border-t md:border-slate-800" : ""
                }`}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="text-slate-400">
                    <h4 className="text-xs uppercase tracking-wider font-ibm-plex font-bold text-slate-300">
                      {dept.name}
                    </h4>
                    <span className="block text-lg font-light text-slate-200 mt-2 font-mono">
                      {dept.metric}
                    </span>
                  </div>
                  <div className={`p-2 border ${
                    dept.status === "syncing"
                      ? "border-cyan-500/20 text-cyan-400 animate-spin"
                      : "border-slate-850 text-slate-500"
                  }`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6 text-[10px] font-mono text-slate-500 border-t border-slate-900/60 pt-3">
                  <span>{dept.details}</span>
                  <span className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      dept.status === "syncing" ? "bg-cyan-400 animate-pulse" : "bg-emerald-500"
                    }`} />
                    {dept.status === "syncing" ? "SYNCING" : "NOMINAL"}
                  </span>
                </div>
              </div>
            );
          })}

        </div>

        {/* Operational Footer Bar */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-mono text-[9px] text-slate-500 px-2">
          <span>LAST NETWORK SYNCHRONIZATION: <strong className="text-slate-300 font-semibold">{lastSync}</strong></span>
          <span>COMPLIANCE STATUS: SOC2 TYPE II, HIPAA COMPLIANT, FHIR CORE</span>
        </div>

      </div>
    </section>
  );
}
