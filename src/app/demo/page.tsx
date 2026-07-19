"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertCircle, Loader2, ShieldCheck, Activity } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

export default function DemoRequestPage() {
  const router = useRouter();
  
  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("");
  
  // Submission States
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [isMuted, setIsMuted] = useState(true);

  // Initialize synth settings
  useEffect(() => {
    setIsMuted(audioSynth.getMuted());
  }, []);

  const handleInputFocus = () => {
    audioSynth.playMonitorBeep();
  };

  const handleMuteToggle = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audioSynth.setMute(nextMuted);
  };

  const validateForm = () => {
    if (!name.trim()) return "Please enter your name.";
    if (!phone.trim()) return "Please enter your phone number.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return "Please enter a valid email address.";
    if (!location.trim()) return "Please specify your clinic/hospital location.";
    if (!purpose.trim()) return "Please let us know what you need Narco Persona for.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    audioSynth.playFootstep();

    const validationError = validateForm();
    if (validationError) {
      audioSynth.playPrinterHum();
      setErrorMessage(validationError);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    setLogs([]);

    // Run terminal-like logging step transitions for an immersive high-tech feel
    const logSteps = [
      "INITIALIZING SECURE FHIR CHANNEL...",
      "PACKAGING DEMO INQUIRY METADATA...",
      "AUTHENTICATING WITH SHEETS GATEWAY...",
      "DISPATCHING NOTIFICATION DISPATCH ROUTE..."
    ];

    for (let i = 0; i < logSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setLogs((prev) => [...prev, `• ${logSteps[i]}`]);
      audioSynth.playMonitorBeep();
    }

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone, email, location, purpose }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit demo request");
      }

      setLogs((prev) => [...prev, "✓ DEMO PROTOCOL COMMITTED SECURELY."]);
      audioSynth.playApprovalBeep();
      setStatus("success");
    } catch (err: any) {
      console.error(err);
      audioSynth.playPrinterHum();
      setErrorMessage(err.message || "Failed to dispatch request. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans overflow-x-hidden bg-grid-pattern pb-20">
      
      {/* 1. Header */}
      <header className="w-full border-b border-slate-900 bg-[#030712]/80 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center relative z-40">
        <button
          onClick={() => {
            audioSynth.playFootstep();
            router.push("/");
          }}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <span className="text-sm uppercase tracking-[0.25em] font-ibm-plex text-slate-100 group-hover:text-cyan-400 transition-colors duration-300 font-bold">
            NARCO PERSONA
          </span>
        </button>

        {/* Audio controls & back link */}
        <div className="flex items-center gap-6">
          <button
            onClick={handleMuteToggle}
            className="text-[10px] uppercase font-mono tracking-widest text-slate-400 hover:text-cyan-400 cursor-pointer transition-colors duration-200"
          >
            AUDIO: {isMuted ? "MUTED" : "ACTIVE"}
          </button>
          
          <button
            onClick={() => {
              audioSynth.playFootstep();
              router.push("/");
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:border-cyan-500 hover:text-cyan-400 text-[10px] tracking-wider uppercase font-ibm-plex transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Platform
          </button>
        </div>
      </header>

      {/* 2. Main Page Container */}
      <main className="max-w-xl mx-auto px-6 pt-16 relative z-10 flex flex-col justify-center min-h-[calc(100vh-140px)]">
        
        {/* Ambient backing light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-cyan-950/10 rounded-full blur-[90px] pointer-events-none" />

        <AnimatePresence mode="wait">
          {status === "idle" || status === "error" ? (
            <motion.div
              key="form-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="border border-slate-800 bg-[#070b13] p-6 md:p-8 flex flex-col gap-6 relative shadow-2xl"
            >
              {/* Form Title Section */}
              <div className="flex justify-between items-start border-b border-slate-800/80 pb-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs uppercase tracking-[0.25em] font-ibm-plex text-cyan-400 font-bold">
                      DEMO REQUEST PROTOCOL
                    </span>
                  </div>
                  <h1 className="text-2xl font-light font-geist text-slate-100 tracking-tight mt-1">
                    Request Platform Access
                  </h1>
                </div>
                <div className="hidden sm:flex text-[9px] font-mono text-slate-500 bg-slate-950 px-2.5 py-1 border border-slate-900 items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>SECURE OVERWATCH SSL</span>
                </div>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                {/* Error Banner */}
                {status === "error" && (
                  <div className="p-3.5 border border-red-950 bg-red-950/20 text-red-400 text-xs font-mono flex items-start gap-2.5 rounded-sm">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">VALIDATION EXCEPTION:</span> {errorMessage}
                    </div>
                  </div>
                )}

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                    Name / Lead Representative
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={handleInputFocus}
                    placeholder="Dr. Alexander Vance"
                    className="w-full px-3 py-2.5 border border-slate-800 bg-slate-950 text-xs font-sans text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650"
                    required
                  />
                </div>

                {/* Phone & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onFocus={handleInputFocus}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2.5 border border-slate-800 bg-slate-950 text-xs font-sans text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={handleInputFocus}
                      placeholder="alexander.vance@clinic.org"
                      className="w-full px-3 py-2.5 border border-slate-800 bg-slate-950 text-xs font-sans text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650"
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                    Location of Clinic / Hospital
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onFocus={handleInputFocus}
                    placeholder="Apollo Hospitals, Greams Road, Chennai"
                    className="w-full px-3 py-2.5 border border-slate-800 bg-slate-950 text-xs font-sans text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650"
                    required
                  />
                </div>

                {/* Purpose */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                    What do you need Narco Persona for?
                  </label>
                  <textarea
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    onFocus={handleInputFocus}
                    placeholder="We want to automate clinical transcription and integrate ambient drug suitability checks directly with our EMR..."
                    rows={4}
                    className="w-full px-3 py-2.5 border border-slate-800 bg-slate-950 text-xs font-sans text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650 resize-none leading-relaxed"
                    required
                  />
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  className="w-full py-4 mt-2 border border-slate-700 bg-slate-900 text-slate-200 text-xs tracking-wider uppercase font-ibm-plex hover:border-cyan-500 hover:text-cyan-400 hover:bg-slate-950 active:scale-98 transition-all duration-300 cursor-pointer"
                >
                  Submit Demo Request
                </button>
              </form>
            </motion.div>
          ) : status === "submitting" ? (
            <motion.div
              key="submitting-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="border border-slate-800 bg-[#070b13] p-8 text-center flex flex-col items-center justify-center min-h-[400px] shadow-2xl relative overflow-hidden"
            >
              {/* Telemetry pulse decoration */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-500/20 animate-loadingLine" />

              <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mb-6" />
              
              <span className="text-xs uppercase tracking-[0.3em] font-ibm-plex text-cyan-400 font-bold mb-1">
                DISPATCHING SECURE REQUEST
              </span>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-6">
                Establishing clinical ledger node...
              </p>

              {/* Console Logs */}
              <div className="w-full max-w-sm bg-slate-950 border border-slate-900 p-4 text-left font-mono text-[10px] text-slate-400 flex flex-col gap-1.5 min-h-[120px] rounded-sm">
                <div className="text-cyan-500/80 font-bold mb-1">STAGING PLATFORM PROTOCOLS:</div>
                {logs.map((log, index) => (
                  <div key={index} className="animate-fadeIn">
                    {log}
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-container"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="border border-slate-800 bg-[#070b13] p-8 text-center flex flex-col items-center justify-center min-h-[400px] shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full border border-cyan-500/40 flex items-center justify-center bg-cyan-950/20 mb-6">
                <CheckCircle className="w-6 h-6 text-cyan-400" />
              </div>

              <span className="text-xs uppercase tracking-[0.3em] font-ibm-plex text-cyan-400 font-bold mb-2">
                DEMO ACCESS PENDING
              </span>
              <h2 className="text-3xl font-light font-geist text-slate-100 tracking-tight mb-4">
                Request Dispatched.
              </h2>
              
              <p className="text-sm text-slate-400 font-light max-w-md mx-auto mb-8 leading-relaxed">
                Your credentials have been securely stored in the clinical sheet registry. 
                Founder Nihaal Suresh will review your requirements and follow up via email within one business cycle.
              </p>

              {/* Submitted Info Card */}
              <div className="w-full bg-[#090f1d] border border-slate-850 p-4 text-left text-xs text-slate-400 flex flex-col gap-2 rounded-sm mb-8 font-mono">
                <div className="text-slate-500 uppercase tracking-wider text-[9px] border-b border-slate-800 pb-1 mb-1 font-bold">
                  RECORDED DATA SUMMARY
                </div>
                <div><span className="text-slate-500">REPRESENTATIVE:</span> {name}</div>
                <div><span className="text-slate-500">FACILITY:</span> {location}</div>
                <div><span className="text-slate-500">COMMUNICATION:</span> {email} / {phone}</div>
              </div>

              <div className="flex gap-4 w-full">
                <button
                  onClick={() => {
                    audioSynth.playFootstep();
                    router.push("/");
                  }}
                  className="flex-1 py-3 border border-slate-700 bg-slate-900 text-slate-200 text-xs tracking-wider uppercase font-ibm-plex hover:border-cyan-500 hover:text-cyan-400 hover:bg-slate-950 active:scale-98 transition-all duration-300 cursor-pointer"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
