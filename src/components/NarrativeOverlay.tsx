"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

interface NarrativeOverlayProps {
  currentScene: number;
}

export interface SceneData {
  id: number;
  label: string;
  headline: string;
  subhead?: string;
  description: string;
}

export const SCENES_DATA: SceneData[] = [
  {
    id: 1,
    label: "01 / INGRESS",
    headline: "Clinical Intelligence for the Next Generation of Hospitals.",
    subhead: "Quiet Infrastructure",
    description: "A clinical system built on precision, designed for enterprise scale, and deployed natively in the cloud. It operates silently in the background, assisting decisions without disruption."
  },
  {
    id: 2,
    label: "02 / ADMISSION",
    headline: "The Journey Begins with a Single Stream.",
    subhead: "Real-time Connectivity",
    description: "As the first details are typed in, an intelligence path begins to flow. Narco Persona connects active admissions to historical context, preparing the hospital for coordinated care."
  },
  {
    id: 3,
    label: "03 / CONSULTATION",
    headline: "Ambient Conversion to Structured Data.",
    subhead: "Zero Disruption",
    description: "Clinical interactions flow naturally. The system converts conversations into structured health records, mapping symptoms directly to terminology codes behind the scenes."
  },
  {
    id: 4,
    label: "04 / WORKFLOW",
    headline: "Interconnected Decision Infrastructure.",
    subhead: "Dynamic Routing",
    description: "Intelligence routes instantly through records, labs, radiology, and pharmacy. A singular medical query checks allergies, clinical guidelines, and histories concurrently."
  },
  {
    id: 5,
    label: "05 / SYNTHESIS",
    headline: "Every decision begins with complete patient context.",
    subhead: "Patient Health Twin",
    description: "A complete timeline forms. Past visits, previous prescriptions, historical lab reports, allergies, and active symptoms assemble into a structured profile, giving doctors absolute clarity."
  },
  {
    id: 6,
    label: "06 / THERAPEUTICS",
    headline: "Tailored Therapeutic Options.",
    subhead: "Personalized Support",
    description: "Three treatment options are presented directly on the clinical monitor. Suitability percentages are calculated based on kidney functions, active guidelines, and safety histories."
  },
  {
    id: 7,
    label: "07 / EVALUATION",
    headline: "Proactive Diagnostics & Safety Checks.",
    subhead: "Prescription Intelligence",
    description: "Selecting a treatment triggers background checks. Dose adjustments, risk predictions, and allergy checks execute silently. No intrusive warnings, just absolute precision."
  },
  {
    id: 8,
    label: "08 / DISPATCH",
    headline: "Seamless Care Coordination.",
    subhead: "Instant Routing",
    description: "With a single approval, orders propagate. The pharmacy preps, the patient receives instructions, follow-up teams are notified, and billing codes populate automatically."
  },
  {
    id: 9,
    label: "09 / OVERWATCH",
    headline: "One Platform. Every Clinical Decision. Connected.",
    subhead: "Hospital-wide Coordination",
    description: "Emergency, intensive care units, outpatients, pharmacy, labs, and administrative suites operate on a single quiet, unified intelligence grid."
  },
  {
    id: 10,
    label: "10 / ARCHITECTURE",
    headline: "Modern Infrastructure, Simplified.",
    subhead: "Cloud-native Intelligence",
    description: "Transforming capital-heavy server rooms into secure, auto-updated, and highly scalable cloud-native operations. Maintenance cycles fade; scalable execution remains."
  },
  {
    id: 11,
    label: "11 / EXPANSION",
    headline: "Scaling the Networks of Tomorrow.",
    subhead: "Clinical Reach",
    description: "Connecting healthcare systems across Tamil Nadu, South India, and beyond. Precision clinical intelligence, made accessible at every bedside."
  },
  {
    id: 12,
    label: "12 / ORIGIN",
    headline: "Building the Intelligence Infrastructure for Modern Healthcare.",
    subhead: "Designed for Systems That Never Sleep",
    description: "Narco Persona was designed in collaboration with clinicians and hospital executives to solve actual administrative and clinical workflow issues at scale."
  }
];

export default function NarrativeOverlay({ currentScene }: NarrativeOverlayProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // Play a soft monitor beep on scene change to draw calm attention
  useEffect(() => {
    if (currentScene > 1 && currentScene <= 12) {
      audioSynth.playFootstep();
      if (currentScene === 6 || currentScene === 8) {
        audioSynth.playApprovalBeep();
      } else if (currentScene === 7) {
        audioSynth.playPrinterHum();
      } else {
        audioSynth.playMonitorBeep();
      }
    }
  }, [currentScene]);

  const handleDemoClick = () => {
    audioSynth.playApprovalBeep();
    router.push("/demo");
  };

  const handleContactClick = () => {
    audioSynth.playMonitorBeep();
    window.location.href = "mailto:founders@narcopersona.com?subject=Inquiry regarding Narco Persona";
  };

  return (
    <div
      ref={containerRef}
      className="relative z-20 w-full pointer-events-none select-none font-sans"
    >
      {/* Narrative steps spaced out vertically to drive scroll */}
      {SCENES_DATA.map((scene, index) => {
        const isActive = currentScene === scene.id;
        const isLast = scene.id === 12;

        return (
          <div
            key={scene.id}
            id={`scene-section-${scene.id}`}
            className="min-h-screen flex flex-col justify-center px-6 md:px-20 lg:px-32 py-20 relative"
          >
            {/* Elegant, clean text block adhering to invisible grid */}
            <div
              className={`max-w-2xl text-left pointer-events-auto transition-all duration-1000 ease-out ${
                isActive
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12 pointer-events-none"
              }`}
            >
              {/* Scene Number / Label */}
              <div className="text-xs uppercase tracking-[0.2em] font-ibm-plex text-cyan-400/80 mb-3 font-semibold">
                {scene.label}
              </div>

              {/* Headline */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light font-geist text-slate-100 tracking-tight leading-[1.1] mb-6">
                {scene.headline}
              </h2>

              {/* Subhead if any */}
              {scene.subhead && (
                <div className="text-sm uppercase tracking-wider text-slate-400 font-ibm-plex font-medium mb-3">
                  {scene.subhead}
                </div>
              )}

              {/* Description */}
              <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed mb-8 max-w-xl">
                {scene.description}
              </p>

              {/* Special CTA triggers for founders/final scene */}
              {isLast && (
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button
                    onClick={handleDemoClick}
                    className="flex items-center justify-center gap-2 px-8 py-4 border border-slate-700 bg-slate-900 text-slate-200 text-sm tracking-wider uppercase font-ibm-plex hover:border-cyan-500 hover:text-cyan-400 hover:bg-slate-900/50 active:scale-98 transition-all duration-300 cursor-pointer"
                  >
                    Request Demo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleContactClick}
                    className="flex items-center justify-center gap-2 px-8 py-4 border border-slate-800 bg-transparent text-slate-400 text-sm tracking-wider uppercase font-ibm-plex hover:border-slate-600 hover:text-slate-200 hover:bg-slate-800/10 active:scale-98 transition-all duration-300 cursor-pointer"
                  >
                    Contact Founder
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
