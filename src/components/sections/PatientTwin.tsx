"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Activity, AlertCircle, Eye, Calendar, Microscope, Pill, CheckSquare } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface TimelineEvent {
  id: string;
  category: "admissions" | "labs" | "prescriptions" | "allergies";
  date: string;
  title: string;
  subtitle: string;
  description: string;
  status: "active" | "warning" | "verified";
  icon: any;
  checkLabel: string;
  checkDetails: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "t1",
    category: "admissions",
    date: "TODAY (10:14 AM)",
    title: "Admitted with Exertional Dyspnea",
    subtitle: "Outpatient Clinic Room 4",
    description: "Presented with shortness of breath and chest tightness for the past 2 days.",
    status: "active",
    icon: User,
    checkLabel: "Intake Validation",
    checkDetails: "Identified chief symptom 'Dyspnea' and mapped to SNOMED CT: 267036007. Commenced safety checks."
  },
  {
    id: "t2",
    category: "labs",
    date: "MAY 2026 (2 MOS AGO)",
    title: "Renal Function Panel (Stage 3a CKD)",
    subtitle: "Department of Pathology",
    description: "Creatinine levels at 1.4 mg/dL. Glomerular Filtration Rate (eGFR) calculated at 52 ml/min.",
    status: "warning",
    icon: Microscope,
    checkLabel: "Renal Clearance Flag",
    checkDetails: "eGFR level 52 dictates dosage adjustments for medications cleared primarily through renal pathways."
  },
  {
    id: "t3",
    category: "prescriptions",
    date: "JANUARY 2026 (6 MOS AGO)",
    title: "Prescribed Lisinopril 10mg QD",
    subtitle: "Cardiology Center",
    description: "ACE inhibitor prescribed for high blood pressure control. Patient reported compliance.",
    status: "verified",
    icon: Pill,
    checkLabel: "Contraindication Check",
    checkDetails: "Lisinopril interacts with NSAIDs and potassium-sparing diuretics. Safeguards locked in patient records."
  },
  {
    id: "t4",
    category: "allergies",
    date: "SEPTEMBER 2021 (HISTORICAL)",
    title: "Severe Sulfa Drug Allergy",
    subtitle: "Clinical Documentation",
    description: "Documented history of severe anaphylaxis. Avoid all sulfonamide antibiotics and compounds.",
    status: "warning",
    icon: AlertCircle,
    checkLabel: "Allergy Cross-Reference",
    checkDetails: "Cross-checks active prescriptions against sulfonamide compounds. High-severity warning active."
  }
];

export default function PatientTwin() {
  const [selectedEventId, setSelectedEventId] = useState("t1");
  const selectedEvent = TIMELINE_EVENTS.find((e) => e.id === selectedEventId) || TIMELINE_EVENTS[0];

  return (
    <section 
      id="patient-twin-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#030712] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Heading and Transcription Mockup */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            03 / COMPLETE PATIENT CONTEXT
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-6">
            Every decision begins with complete patient context.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed mb-8">
            Instead of searching through fragmented records, clinicians see a unified longitudinal twin. Narco Persona scans laboratory, prescription, and historical documents to assemble a complete safety profile instantly.
          </p>

          {/* Ambient Speech Box Simulation */}
          <div className="border border-slate-800 bg-[#070b13] p-5 font-mono text-[11px] text-slate-400">
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-3 mb-3">
              <span className="text-[10px] text-cyan-400 tracking-wider font-bold uppercase">Ambient Dictation Logs</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="italic mb-2">
              &ldquo;...Patient Balaji has a history of hypertension, taking Lisinopril. We need to evaluate his recent dyspnea but must keep in mind his mild renal dysfunction...&rdquo;
            </p>
            <div className="border-t border-slate-800/80 pt-3 flex flex-wrap gap-2 text-[9px]">
              <span className="bg-slate-900 px-2 py-0.5 text-slate-300 border border-slate-800">SNOMED: Hypertension</span>
              <span className="bg-slate-900 px-2 py-0.5 text-slate-300 border border-slate-800">eGFR: 52 ml/min</span>
              <span className="bg-slate-900 px-2 py-0.5 text-slate-300 border border-slate-800">Lisinopril QD</span>
            </div>
          </div>
        </div>

        {/* Right Column: Longitudinal Twin Timeline Grid */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="border border-slate-800 bg-[#070b13] p-6 flex flex-col gap-6 text-left">
            <h3 className="text-xs uppercase tracking-wider font-ibm-plex text-slate-400 font-semibold border-b border-slate-800 pb-3">
              Patient Health Twin Timeline
            </h3>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Timeline Track */}
              <div className="flex-1 flex flex-col gap-4">
                {TIMELINE_EVENTS.map((event) => {
                  const isActive = event.id === selectedEventId;
                  const IconComp = event.icon;

                  return (
                    <button
                      key={event.id}
                      onClick={() => {
                        audioSynth.playFootstep();
                        setSelectedEventId(event.id);
                      }}
                      className={`w-full p-4 border text-left cursor-pointer transition-all duration-300 flex items-start gap-4 ${
                        isActive
                          ? "border-cyan-500/80 bg-cyan-950/10"
                          : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
                      }`}
                    >
                      <div className={`p-2 shrink-0 rounded-none border ${
                        event.status === "warning"
                          ? "border-amber-500/30 text-amber-500 bg-amber-500/5"
                          : event.status === "active"
                          ? "border-cyan-400/30 text-cyan-400 bg-cyan-400/5"
                          : "border-slate-700 text-slate-400 bg-slate-900"
                      }`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <span className="block text-[9px] font-mono text-slate-500 uppercase font-semibold">
                          {event.date}
                        </span>
                        <h4 className="text-xs font-semibold text-slate-200 mt-0.5 truncate">
                          {event.title}
                        </h4>
                        <span className="block text-[10px] text-slate-400 truncate mt-0.5">
                          {event.subtitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Inspection Node Details */}
              <div className="w-full md:w-64 border border-slate-800 bg-[#090f1d]/50 p-5 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedEvent.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4 text-xs"
                  >
                    <div>
                      <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-1">
                        Node Checkpoint
                      </span>
                      <span className="text-[11px] font-bold text-slate-200 uppercase font-mono">
                        {selectedEvent.checkLabel}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-500 block text-[9px] uppercase tracking-wider mb-1">
                        Historical Event
                      </span>
                      <p className="text-[11px] text-slate-400 leading-normal">
                        {selectedEvent.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-800/80 pt-3">
                      <span className="text-cyan-400 block text-[9px] uppercase tracking-wider font-bold mb-1">
                        Active Verification
                      </span>
                      <p className="text-[11px] text-slate-300 leading-normal font-mono">
                        {selectedEvent.checkDetails}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-[9px] text-slate-500 font-mono">
                  <CheckSquare className="w-3.5 h-3.5 text-cyan-400" />
                  <span>SYNCHRONIZED CORE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
