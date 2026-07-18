"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { audioSynth } from "@/utils/audioSynth";

export default function AudioToggle() {
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    audioSynth.setMute(nextState);
    
    // Play a gentle confirm beep when unmuting
    if (!nextState) {
      setTimeout(() => {
        audioSynth.playMonitorBeep();
      }, 300);
    }
  };

  // Sync initial state if needed
  useEffect(() => {
    setIsMuted(audioSynth.getMuted());
  }, []);

  return (
    <button
      onClick={toggleSound}
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center p-3 border border-slate-800 bg-[#0b0f19]/80 backdrop-blur-md text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 active:scale-95 transition-all duration-300"
      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      title={isMuted ? "Unmute Ambiance" : "Mute Ambiance"}
      id="audio-toggle-btn"
    >
      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      <span className="sr-only">{isMuted ? "Unmute Ambiance" : "Mute Ambiance"}</span>
    </button>
  );
}
