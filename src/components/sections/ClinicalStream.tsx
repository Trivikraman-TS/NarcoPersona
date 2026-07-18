"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { UserPlus, FolderHeart, FlaskConical, ScanFace, Pill, FileText, Compass } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface StreamNode {
  id: number;
  label: string;
  sublabel: string;
  icon: any;
}

const STREAM_NODES: StreamNode[] = [
  { id: 1, label: "Admissions", sublabel: "Intake desk", icon: UserPlus },
  { id: 2, label: "Patient Records", sublabel: "EMR Core", icon: FolderHeart },
  { id: 3, label: "Laboratory", sublabel: "Diagnostic logs", icon: FlaskConical },
  { id: 4, label: "Radiology", sublabel: "DICOM imaging", icon: ScanFace },
  { id: 5, label: "Pharmacy", sublabel: "E-prescribing", icon: Pill },
  { id: 6, label: "Medical History", sublabel: "Historical chart", icon: FileText },
  { id: 7, label: "Clinical Guidelines", sublabel: "CDSS rules", icon: Compass }
];

export default function ClinicalStream() {
  const [activeStep, setActiveStep] = useState(1);

  // Auto traverse the pipeline
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        const next = prev === STREAM_NODES.length ? 1 : prev + 1;
        // Play a soft monitor tick when changing active nodes to sync soundscape
        audioSynth.playMonitorBeep();
        return next;
      });
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="intelligence-stream-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#040815] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            02 / ADMISSION & PIPELINE FLOW
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-4">
            The Journey Begins with a Single Stream.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed">
            As a patient checks in, an intelligence path begins to flow. Narco Persona connects active admissions to active diagnostic departments in real time, coordinating decision checks quietly.
          </p>
        </div>

        {/* Animated Horizontal Pipeline Container */}
        <div className="relative w-full py-10 overflow-x-auto scrollbar-hide">
          <div className="min-w-[1000px] relative flex justify-between items-center px-4">
            
            {/* The SVG Connecting Blue Line Background */}
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-slate-800 -translate-y-1/2 z-0" />
            
            {/* The SVG Glowing Active Stream Line */}
            <div 
              className="absolute top-1/2 left-0 h-[2px] bg-cyan-400 -translate-y-1/2 z-10 transition-all duration-1000 ease-in-out shadow-[0_0_8px_#06b6d4]"
              style={{
                width: `${((activeStep - 1) / (STREAM_NODES.length - 1)) * 100}%`
              }}
            />

            {/* Glowing moving dot indicator */}
            <motion.div 
              className="absolute top-1/2 w-4 h-4 rounded-full bg-cyan-400 -translate-y-1/2 z-20 shadow-[0_0_12px_#22d3ee] border-2 border-white"
              animate={{
                left: `calc(${((activeStep - 1) / (STREAM_NODES.length - 1)) * 100}% - 8px)`
              }}
              transition={{
                duration: 1.0,
                ease: "easeInOut"
              }}
            />

            {/* Nodes Render */}
            {STREAM_NODES.map((node) => {
              const isPast = node.id < activeStep;
              const isActive = node.id === activeStep;
              const NodeIcon = node.icon;

              return (
                <button
                  key={node.id}
                  onClick={() => {
                    audioSynth.playMonitorBeep();
                    setActiveStep(node.id);
                  }}
                  className="flex flex-col items-center text-center focus:outline-none z-30 cursor-pointer group"
                >
                  {/* Icon Node circle */}
                  <div 
                    className={`w-14 h-14 rounded-none border flex items-center justify-center transition-all duration-500 bg-[#070b13] ${
                      isActive
                        ? "border-cyan-400 text-cyan-400 scale-110 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                        : isPast
                        ? "border-cyan-500/40 text-cyan-500/70"
                        : "border-slate-800 text-slate-500 group-hover:border-slate-600 group-hover:text-slate-300"
                    }`}
                  >
                    <NodeIcon className="w-5 h-5" />
                  </div>

                  {/* Text Details */}
                  <div className="mt-4">
                    <span 
                      className={`block text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                        isActive ? "text-cyan-400" : "text-slate-300"
                      }`}
                    >
                      {node.label}
                    </span>
                    <span className="block text-[10px] text-slate-500 font-mono mt-0.5">
                      {node.sublabel}
                    </span>
                  </div>
                </button>
              );
            })}

          </div>
        </div>

        {/* Informative Detail Board */}
        <div className="mt-12 border border-slate-800 bg-[#070b13]/60 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-4 items-center">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
            <div className="text-left">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Active Pipeline Status</span>
              <span className="text-xs text-slate-300">
                Data routed to: <strong className="text-cyan-400 font-semibold uppercase">{STREAM_NODES[activeStep - 1].label}</strong>
              </span>
            </div>
          </div>
          <div className="text-left sm:text-right font-mono text-[10px] text-slate-500">
            TRANSMISSION SPEED: <span className="text-slate-300">0.02ms</span> • STANDARDS: FHIR, HL7 v2
          </div>
        </div>

      </div>
    </section>
  );
}
