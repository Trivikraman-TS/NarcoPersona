"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Compass, HelpCircle } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

export default function FoundersOffice() {
  const [showChooser, setShowChooser] = useState(false);
  const [customEmail, setCustomEmail] = useState("");
  const [selectedSession, setSelectedSession] = useState<number | string>("0");
  
  const handleDemoClick = () => {
    audioSynth.playApprovalBeep();
    // Redirect to Google Forms placeholder (user will supply final link later)
    window.open("https://docs.google.com/forms/", "_blank");
  };

  const handleContactClick = () => {
    audioSynth.playMonitorBeep();
    setShowChooser(true);
  };

  const launchGmail = () => {
    audioSynth.playApprovalBeep();
    setShowChooser(false);
    const email = "nihaalsuresh@gmail.com";
    const subject = encodeURIComponent("Enterprise Inquiry: Narco Persona");
    
    // User-agent detection to distinguish between computers/laptops and mobile devices
    const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

    if (isMobile) {
      // Mobile: trigger native mailto protocol (opens Gmail app if default)
      window.location.href = `mailto:${email}?subject=${subject}`;
    } else {
      // Desktop: direct redirect to Gmail browser compose interface
      let authParam = "";
      if (customEmail.trim()) {
        authParam = `&authuser=${encodeURIComponent(customEmail.trim())}`;
      } else {
        authParam = `&authuser=${selectedSession}`;
      }
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}${authParam}`, "_blank");
    }
  };

  return (
    <section 
      id="founders-section"
      className="border-b border-slate-900 bg-[#030712] relative overflow-hidden"
    >
      {/* 1. FOUNDERS VISION PANEL (SCENE 12) */}
      <div className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-b border-slate-900/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Vision Message */}
          <div className="lg:col-span-5 flex flex-col text-left justify-center">
            <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400 font-semibold mb-3 block">
              08 / PLATFORM ORIGINS
            </span>
            <h2 className="text-3xl md:text-4xl font-light font-geist text-slate-100 tracking-tight leading-tight mb-6">
              Designed in the clinic. Engineered for scale.
            </h2>
            <p className="text-sm md:text-base text-slate-400 font-light leading-relaxed mb-6">
              Narco Persona was founded inside the office of clinical practitioners who saw the friction in daily workflows. It is not an abstract technology layer; it is software built to align with actual physician movements.
            </p>
          </div>

          {/* Right Vision Principles Block */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Core Principle 1 */}
            <div className="p-6 border border-slate-800 bg-[#070b13] text-left flex flex-col justify-between min-h-[180px]">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">01 / INTEGRATION LIMITS</span>
                <h4 className="text-xs font-semibold text-slate-200">Zero Administrative Friction</h4>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  Clinicians should look at patients, not dashboards. The system functions ambiently, converting natural speech to structured EMR formats.
                </p>
              </div>
            </div>

            {/* Core Principle 2 */}
            <div className="p-6 border border-slate-800 bg-[#070b13] text-left flex flex-col justify-between min-h-[180px]">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">02 / INTERACTION PARADIGMS</span>
                <h4 className="text-xs font-semibold text-slate-200">Quiet Safeguards</h4>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  No popup alerts or modal interruptions. Safety checks (allergies, dosages, clearances) appear directly within EMR workflows as inline indicators.
                </p>
              </div>
            </div>

            {/* Core Principle 3 */}
            <div className="p-6 border border-slate-800 bg-[#070b13] text-left flex flex-col justify-between min-h-[180px]">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">03 / PERFORMANCE TARGETS</span>
                <h4 className="text-xs font-semibold text-slate-200">Continuous Processing</h4>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  Engineered with sub-millisecond compile loops. All data (lab logs, imaging checks) is evaluated in a single continuous background stream.
                </p>
              </div>
            </div>

            {/* Core Principle 4 */}
            <div className="p-6 border border-slate-800 bg-[#070b13] text-left flex flex-col justify-between min-h-[180px]">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-2">04 / DEPLOYMENT PROTOCOLS</span>
                <h4 className="text-xs font-semibold text-slate-200">Secure Cloud Core</h4>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  Deployed natively on secure multi-region clouds. Zero local database maintenance. Automated upgrades ensure software is always up to date.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. NIGHT DUTY / FINAL CTA SECTION (FINAL SCENE) */}
      <div className="py-32 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto text-center relative z-10">
        
        {/* Animated ambient night pulsing light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-950/15 rounded-full blur-[80px] pointer-events-none animate-glowPulse" />
        
        <span className="text-xs uppercase tracking-[0.25em] font-ibm-plex text-cyan-400 font-semibold mb-4 block">
          NARCO PERSONA
        </span>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-geist text-slate-100 tracking-tight leading-[1.08] mb-8 max-w-3xl mx-auto">
          Building the Intelligence Infrastructure for Modern Healthcare.
        </h2>

        <p className="text-slate-400 text-sm md:text-base font-light max-w-lg mx-auto mb-10 leading-relaxed">
          The hospital never sleeps. Neither does Narco Persona. While the corridors grow quiet and night shifts take over, the blue intelligence stream continues to audit decisions.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleDemoClick}
            className="flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 bg-slate-900 text-slate-200 text-xs tracking-wider uppercase font-ibm-plex hover:border-cyan-500 hover:text-cyan-400 hover:bg-slate-950 active:scale-98 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            Request Technical Demo
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={handleContactClick}
            className="flex items-center justify-center gap-2 px-8 py-4 border border-slate-850 bg-transparent text-slate-500 text-xs tracking-wider uppercase font-ibm-plex hover:border-slate-700 hover:text-slate-300 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            Contact Founder
            <Mail className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* GMAIL SESSION CHOOSER MODAL */}
      {showChooser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm px-6">
          <div className="w-full max-w-md border border-slate-800 bg-[#070b13] p-6 text-left flex flex-col gap-6 relative animate-fadeIn">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
              <span className="text-xs uppercase tracking-[0.25em] font-ibm-plex text-cyan-400 font-bold">
                SELECT GMAIL SENDER
              </span>
              <button 
                onClick={() => { audioSynth.playMonitorBeep(); setShowChooser(false); }}
                className="text-slate-500 hover:text-slate-300 text-xs font-mono cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            {/* Modal Description */}
            <p className="text-[11px] text-slate-400 leading-normal font-sans">
              Gmail supports composing from specific accounts. Select your active browser session index (Account 1, 2, or 3) or enter a custom email address to open Gmail compose under that account.
            </p>

            {/* Session Options Grid */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Session Index
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((sessionIdx) => {
                  const isSelected = selectedSession === String(sessionIdx) && !customEmail;
                  return (
                    <button
                      key={sessionIdx}
                      onClick={() => {
                        audioSynth.playFootstep();
                        setSelectedSession(String(sessionIdx));
                        setCustomEmail("");
                      }}
                      className={`py-2 text-[10px] font-mono border tracking-wider transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "border-cyan-500/80 bg-cyan-950/20 text-cyan-400 font-bold"
                          : "border-slate-800 bg-slate-950 hover:border-slate-700 text-slate-400"
                      }`}
                    >
                      Account {sessionIdx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom email input */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Or Compose From Specific Email
              </span>
              <input
                type="email"
                value={customEmail}
                onChange={(e) => {
                  setCustomEmail(e.target.value);
                  setSelectedSession("");
                }}
                placeholder="name@gmail.com"
                className="w-full px-3 py-2 border border-slate-800 bg-slate-950 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-650"
              />
            </div>

            {/* Continue button */}
            <button
              onClick={launchGmail}
              className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-slate-900 font-bold uppercase tracking-wider text-[10px] font-ibm-plex transition-colors cursor-pointer"
            >
              Continue to Compose Mail
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
