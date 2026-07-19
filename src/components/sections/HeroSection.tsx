"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck, Activity, Users, Layers } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface HeroSectionProps {
  onLearnMore: () => void;
}

export default function HeroSection({ onLearnMore }: HeroSectionProps) {
  const router = useRouter();
  const handleDemoClick = () => {
    audioSynth.playFootstep();
    router.push("/demo");
  };

  return (
    <section 
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-32 pb-20 border-b border-slate-900 bg-[#030712] overflow-hidden"
    >
      {/* Decorative subtle ambient backing */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Heading and Messaging */}
        <div className="lg:col-span-6 flex flex-col text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-slate-800 bg-slate-950 text-slate-400 text-xs font-mono tracking-widest uppercase mb-6 w-fit"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Narco Persona v1.2
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-light font-geist text-slate-100 tracking-tight leading-[1.08] mb-6"
          >
            Clinical Intelligence for the Next Generation of Hospitals.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-slate-400 font-light leading-relaxed mb-8 max-w-lg"
          >
            A clinical system built on precision, designed for enterprise scale, and deployed natively in the cloud. It operates silently in the background, assisting decisions without disruption.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={onLearnMore}
              className="flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-700 bg-slate-900 text-slate-200 text-xs tracking-wider uppercase font-ibm-plex hover:border-cyan-500 hover:text-cyan-400 hover:bg-slate-950/50 active:scale-98 transition-all duration-300 cursor-pointer"
            >
              Explore Workflow
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleDemoClick}
              className="flex items-center justify-center gap-2 px-6 py-3.5 border border-slate-850 bg-transparent text-slate-400 text-xs tracking-wider uppercase font-ibm-plex hover:border-slate-700 hover:text-slate-200 transition-all duration-300 cursor-pointer"
            >
              Request Executive Demo
            </button>
          </motion.div>
        </div>

        {/* Right Column: High-Fidelity Dashboard Mockup */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="border border-slate-800 bg-[#070b13] p-6 text-left font-sans flex flex-col gap-6"
          >
            {/* Mockup Header */}
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span className="text-xs uppercase tracking-[0.25em] font-ibm-plex text-slate-400 font-bold">
                  CLINIC OVERWATCH
                </span>
              </div>
              <div className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 border border-slate-900">
                FHIR RUNTIME: ACTIVE
              </div>
            </div>

            {/* Dashboard Telemetry Items */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-slate-800/60 bg-[#090f1d]/40">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] uppercase tracking-wider">Active Stream Audits</span>
                </div>
                <div className="text-xl font-light font-mono text-slate-200">14,842/sec</div>
                <div className="text-[9px] text-emerald-400 font-mono mt-0.5">✓ Zero queue latency</div>
              </div>

              <div className="p-4 border border-slate-800/60 bg-[#090f1d]/40">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-[10px] uppercase tracking-wider">Drug-Drug Screenings</span>
                </div>
                <div className="text-xl font-light font-mono text-slate-200">100.0%</div>
                <div className="text-[9px] text-slate-500 font-mono mt-0.5">Real-time safety checks</div>
              </div>

              <div className="p-4 border border-slate-800/60 bg-[#090f1d]/40">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] uppercase tracking-wider">Connected Clinicians</span>
                </div>
                <div className="text-xl font-light font-mono text-slate-200">1,248</div>
                <div className="text-[9px] text-cyan-400/80 font-mono mt-0.5">South India Network</div>
              </div>

              <div className="p-4 border border-slate-800/60 bg-[#090f1d]/40">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[10px] uppercase tracking-wider">Decision Trees Checked</span>
                </div>
                <div className="text-xl font-light font-mono text-slate-200">184,912</div>
                <div className="text-[9px] text-slate-500 font-mono mt-0.5">Updated 4 mins ago</div>
              </div>
            </div>

            {/* Bottom active check console */}
            <div className="bg-[#090f1d] border border-slate-800 p-4 font-mono text-[10px] text-slate-400 flex flex-col gap-1">
              <div className="text-cyan-400 font-bold mb-1">✓ ACTIVE CLINICAL PIPELINE CHECK:</div>
              <div>• Transcribing ambient room audio... <span className="text-emerald-400">OK</span></div>
              <div>• Syncing kidney clearance rates (eGFR)... <span className="text-emerald-400">OK</span></div>
              <div>• Verifying drug allergies... <span className="text-emerald-400">OK</span></div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
