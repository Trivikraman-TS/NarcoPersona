"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Lenis from "lenis";
import { Activity, ShieldCheck, HelpCircle } from "lucide-react";

// Import custom visual sections
import HeroSection from "@/components/sections/HeroSection";
import ClinicalStream from "@/components/sections/ClinicalStream";
import PatientTwin from "@/components/sections/PatientTwin";
import PersonalizedMedicine from "@/components/sections/PersonalizedMedicine";
import HospitalOverwatch from "@/components/sections/HospitalOverwatch";
import BusinessTransition from "@/components/sections/BusinessTransition";
import RegionalMap from "@/components/sections/RegionalMap";
import FoundersOffice from "@/components/sections/FoundersOffice";
import AudioToggle from "@/components/AudioToggle";

import { audioSynth } from "@/utils/audioSynth";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 1. Initialize Lenis (Smooth Scroll)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Track scroll progress for scroll indicator
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress(window.scrollY / scrollHeight);
      }
    };
    window.addEventListener("scroll", handleScroll);

    // Dynamic HMR loader timer
    const loadTimer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => {
        audioSynth.playMonitorBeep();
      }, 500);
    }, 1200);

    // RAF loop for Lenis
    let rafId: number;
    const update = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);

    return () => {
      clearTimeout(loadTimer);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      audioSynth.stopHospitalHum();
    };
  }, []);

  const handleScrollToId = (id: string) => {
    audioSynth.playFootstep();
    const element = document.getElementById(id);
    if (element && lenisRef.current) {
      lenisRef.current.scrollTo(element, {
        duration: 1.6,
      });
    }
  };

  return (
    <div id="main-scroll-container" className="relative w-full min-h-screen bg-[#030712] font-sans overflow-x-hidden">
      
      {/* 1. PROGRESS BAR INDEX (TOP FIXED) */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-50 bg-slate-900 pointer-events-none">
        <div 
          className="h-full bg-cyan-500 shadow-[0_0_8px_#06b6d4] transition-all duration-100 ease-out" 
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* 2. LOADING SCREEN */}
      {loading && (
        <div className="fixed inset-0 z-50 bg-[#030712] flex flex-col items-center justify-center font-sans text-slate-100">
          <div className="flex flex-col items-center max-w-md px-6 text-center">
            <Activity className="w-8 h-8 text-cyan-400 mb-6 animate-pulse" />
            <h2 className="text-base uppercase tracking-[0.3em] font-ibm-plex text-slate-100 mb-2 font-bold">
              NARCO PERSONA
            </h2>
            <div className="w-32 h-[1px] bg-slate-800 relative overflow-hidden mb-4">
              <div className="absolute top-0 left-0 h-[1px] bg-cyan-400 animate-loadingLine w-full" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
              Clinical Intelligence Core Initializing...
            </p>
          </div>
        </div>
      )}

      {/* 3. ENTERPRISE NAVIGATION HEADER */}
      <header className="fixed top-0 left-0 w-full z-40 border-b border-slate-900/60 bg-[#030712]/80 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center pointer-events-auto">
        <button
          onClick={() => handleScrollToId("hero-section")}
          className="flex items-center gap-3 group text-left cursor-pointer"
          id="logo-home-link"
        >
          <span className="text-sm uppercase tracking-[0.25em] font-ibm-plex text-slate-100 group-hover:text-cyan-400 transition-colors duration-300 font-bold">
            NARCO PERSONA
          </span>
        </button>

        {/* Navigation Items (Center) */}
        <nav className="hidden lg:flex gap-8 text-[11px] uppercase tracking-widest font-ibm-plex text-slate-400">
          <button
            onClick={() => handleScrollToId("hero-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-platform-btn"
          >
            Platform
          </button>
          <button
            onClick={() => handleScrollToId("intelligence-stream-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-stream-btn"
          >
            Pipeline
          </button>
          <button
            onClick={() => handleScrollToId("patient-twin-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-twin-btn"
          >
            Context
          </button>
          <button
            onClick={() => handleScrollToId("personalized-medicine-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-therapeutics-btn"
          >
            Therapeutics
          </button>
          <button
            onClick={() => handleScrollToId("hospital-overwatch-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-overwatch-btn"
          >
            Overwatch
          </button>
          <button
            onClick={() => handleScrollToId("business-transition-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-infrastructure-btn"
          >
            Infrastructure
          </button>
          <button
            onClick={() => handleScrollToId("regional-map-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-network-btn"
          >
            Network
          </button>
          <button
            onClick={() => handleScrollToId("founders-section")}
            className="hover:text-slate-100 cursor-pointer transition-colors duration-200"
            id="nav-founders-btn"
          >
            Founders
          </button>
        </nav>

        {/* Right CTA */}
        <div>
          <button
            onClick={() => {
              audioSynth.playFootstep();
              router.push("/demo");
            }}
            className="px-4 py-2 border border-slate-800 hover:border-cyan-500 hover:text-cyan-400 text-[10px] tracking-wider uppercase font-ibm-plex transition-all duration-300 cursor-pointer"
            id="request-demo-btn"
          >
            Request Demo
          </button>
        </div>
      </header>

      {/* 4. MAIN LANDING PAGE SECTIONS */}
      <main className="relative z-10 w-full bg-grid-pattern">
        
        {/* Scene 1: Hero Section */}
        <HeroSection onLearnMore={() => handleScrollToId("intelligence-stream-section")} />

        {/* Scene 2 & 4: Admissions & Clinical Stream Pipeline */}
        <ClinicalStream />

        {/* Scene 3 & 5: Patient Health Twin Timeline */}
        <PatientTwin />

        {/* Scene 6 & 7: Suitability & Prescription Safety checks */}
        <PersonalizedMedicine />

        {/* Scene 8 & 9: Dispatch & Connected Overwatch Grid */}
        <HospitalOverwatch />

        {/* Scene 10: Infrastructure Business Transformation */}
        <BusinessTransition />

        {/* Scene 11: Regional Scaling Map */}
        <RegionalMap />

        {/* Scene 12 & Final Scene: Founders Office and CTA Footer */}
        <FoundersOffice />

      </main>

      {/* 5. PROCEDURAL AMBIENT SOUND CONTROLLER */}
      <AudioToggle />

      {/* 6. STATIC CORPORATE FOOTER */}
      <footer className="py-12 px-6 md:px-12 bg-[#02050e] border-t border-slate-900 text-left relative z-25">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-slate-400 font-bold">
              NARCO PERSONA
            </span>
            <span className="text-[10px] text-slate-600 font-mono">
              © 2026 Narco Persona, Inc. All rights reserved.
            </span>
          </div>
          <div className="flex gap-8 text-[10px] font-mono text-slate-500">
            <a href="#" className="hover:text-slate-300">PRIVACY PROTOCOL</a>
            <a href="#" className="hover:text-slate-300">FHIR CERTIFICATION</a>
            <a href="#" className="hover:text-slate-300">TRUST CENTER</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
