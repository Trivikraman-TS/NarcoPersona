"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, AlertCircle, RefreshCw, XCircle } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface MedicineOption {
  id: string;
  name: string;
  suitability: number;
  clearance: string;
  dosage: string;
  allergyCheck: "pass" | "fail";
  doseAdjust: "none" | "renal-reduced" | "contraindicated";
  interaction: "none" | "minor-warning" | "major-contraindication";
  reason: string;
}

const MEDICINE_OPTIONS: MedicineOption[] = [
  {
    id: "med-a",
    name: "Medicine A (Primary Option)",
    suitability: 92,
    clearance: "Hepatic Pathway (90%)",
    dosage: "10mg QD (Renal Adjusted)",
    allergyCheck: "pass",
    doseAdjust: "renal-reduced",
    interaction: "none",
    reason: "Cleared primarily via liver. Safe for Stage 3a CKD. Dose reduced by 50% from standard 20mg to avoid accumulation."
  },
  {
    id: "med-b",
    name: "Medicine B (Secondary Option)",
    suitability: 86,
    clearance: "Biliary Pathway (60%)",
    dosage: "50mg BID (Standard Dosing)",
    allergyCheck: "pass",
    doseAdjust: "none",
    interaction: "minor-warning",
    reason: "Requires standard dosing. Minor blood-pressure fluctuation warning when paired with Lisinopril."
  },
  {
    id: "med-c",
    name: "Medicine C (Contraindicated)",
    suitability: 79,
    clearance: "Renal Pathway (100%)",
    dosage: "Not recommended",
    allergyCheck: "fail",
    doseAdjust: "contraindicated",
    interaction: "major-contraindication",
    reason: "Requires 100% renal clearance. Mr. Balaji's eGFR (52 ml/min) contraindicates clearance. Contains trace sulfonamide compounds."
  }
];

export default function PersonalizedMedicine() {
  const [selectedMedId, setSelectedMedId] = useState("med-a");
  const [verifying, setVerifying] = useState(false);
  const selectedMed = MEDICINE_OPTIONS.find((m) => m.id === selectedMedId) || MEDICINE_OPTIONS[0];

  const handleSelectMed = (id: string) => {
    audioSynth.playFootstep();
    setSelectedMedId(id);
    setVerifying(true);
    
    // Simulate safety checks run
    setTimeout(() => {
      setVerifying(false);
      if (id === "med-a") {
        audioSynth.playApprovalBeep();
      } else if (id === "med-c") {
        audioSynth.playMonitorBeep();
      } else {
        audioSynth.playPrinterHum();
      }
    }, 600);
  };

  return (
    <section 
      id="personalized-medicine-section"
      className="py-24 px-6 md:px-12 lg:px-24 border-b border-slate-900 bg-[#040815] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Headline and Descriptions */}
        <div className="lg:col-span-5 flex flex-col justify-center text-left">
          <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
            04 / CLINICAL THERAPEUTICS
          </span>
          <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-6">
            Tailored therapeutic suitability, verified instantly.
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed mb-6">
            The platform compares treatment options directly on the clinical workstation. Narco Persona adjusts doses, evaluates drug-drug interactions, and tests allergies quietly before the prescription is signed.
          </p>
          <div className="font-mono text-[10px] text-slate-500 border-l-2 border-slate-800 pl-4 mt-2">
            CONTRADICTIONS IDENTIFIED VIA: <br />
            Kidney function (eGFR 52) • Active Lisinopril therapy • Sulfa allergy history
          </div>
        </div>

        {/* Right Column: Interactive Clinical Workstation */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="border border-slate-800 bg-[#070b13] p-6 text-left flex flex-col gap-6">
            <h3 className="text-xs uppercase tracking-wider font-ibm-plex text-slate-400 font-semibold border-b border-slate-800 pb-3">
              Therapeutic Suitability Matrix
            </h3>

            {/* Suitability options list */}
            <div className="flex flex-col gap-3">
              {MEDICINE_OPTIONS.map((med) => {
                const isSelected = med.id === selectedMedId;
                return (
                  <button
                    key={med.id}
                    onClick={() => handleSelectMed(med.id)}
                    className={`w-full p-4 border text-left cursor-pointer transition-all duration-300 flex items-center justify-between gap-4 ${
                      isSelected
                        ? "border-cyan-500/80 bg-cyan-950/10"
                        : "border-slate-800 hover:border-slate-700 bg-slate-950/20"
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">
                        {med.name}
                      </h4>
                      <span className="block text-[10px] text-slate-500 font-mono mt-0.5">
                        Clearance: {med.clearance}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span 
                        className={`px-2 py-0.5 border font-mono font-bold text-xs rounded-none ${
                          med.suitability >= 90
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : med.suitability >= 80
                            ? "border-slate-700 bg-slate-800 text-slate-400"
                            : "border-red-500/20 bg-red-500/10 text-red-400"
                        }`}
                      >
                        {med.suitability}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Verification Log */}
            <div className="border border-slate-800 bg-[#090f1d]/50 p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">
                  Active Drug Screen: {selectedMed.name.split(" ")[0]}
                </span>
                {verifying && (
                  <span className="flex items-center gap-1.5 text-[9px] font-mono text-cyan-400 animate-pulse">
                    <RefreshCw className="w-3 h-3 animate-spin" /> RUNNING CHECKS...
                  </span>
                )}
              </div>

              {!verifying && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[10px] font-mono">
                  {/* Allergy Check */}
                  <div className={`p-2 border ${
                    selectedMed.allergyCheck === "pass"
                      ? "border-emerald-900/30 bg-emerald-950/10 text-emerald-400"
                      : "border-red-900/30 bg-red-950/10 text-red-400"
                  } flex items-start gap-1.5`}>
                    {selectedMed.allergyCheck === "pass" ? (
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold block">ALLERGY CHECK</span>
                      {selectedMed.allergyCheck === "pass" ? "Passed (No Sulfa)" : "FAIL (Contains Sulfa)"}
                    </div>
                  </div>

                  {/* Dosage Adjustment */}
                  <div className={`p-2 border ${
                    selectedMed.doseAdjust === "none"
                      ? "border-emerald-900/30 bg-emerald-950/10 text-emerald-400"
                      : selectedMed.doseAdjust === "renal-reduced"
                      ? "border-amber-900/30 bg-amber-950/10 text-amber-400"
                      : "border-red-900/30 bg-red-950/10 text-red-400"
                  } flex items-start gap-1.5`}>
                    {selectedMed.doseAdjust === "contraindicated" ? (
                      <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    ) : selectedMed.doseAdjust === "renal-reduced" ? (
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold block">DOSE CLEARANCE</span>
                      {selectedMed.doseAdjust === "none"
                        ? "Standard Dose"
                        : selectedMed.doseAdjust === "renal-reduced"
                        ? "50% Renal Reduction"
                        : "Contraindicated"}
                    </div>
                  </div>

                  {/* Interaction Check */}
                  <div className={`p-2 border ${
                    selectedMed.interaction === "none"
                      ? "border-emerald-900/30 bg-emerald-950/10 text-emerald-400"
                      : selectedMed.interaction === "minor-warning"
                      ? "border-amber-900/30 bg-amber-950/10 text-amber-400"
                      : "border-red-900/30 bg-red-950/10 text-red-400"
                  } flex items-start gap-1.5`}>
                    {selectedMed.interaction === "none" ? (
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold block">INTERACTIONS</span>
                      {selectedMed.interaction === "none"
                        ? "Safe (Lisinopril)"
                        : selectedMed.interaction === "minor-warning"
                        ? "Minor interaction"
                        : "Severe interaction"}
                    </div>
                  </div>
                </div>
              )}

              {/* Suitability Rationale */}
              <div className="text-[10px] text-slate-400 leading-normal border-t border-slate-800/80 pt-3 flex gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <span className="font-bold text-slate-300 block mb-0.5">Rationale Context</span>
                  {selectedMed.reason}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
