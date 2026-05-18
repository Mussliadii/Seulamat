import React from 'react';
import { Activity } from 'lucide-react';

interface Props {
  onTrigger: () => void;
  isEmergency: boolean;
}

export default function SimulationButton({ onTrigger, isEmergency }: Props) {
  if (isEmergency) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] flex flex-col items-center gap-4">
      <button
        onClick={onTrigger}
        className="sb-pill bg-emergency-red text-white px-8 py-5 font-bold text-lg sb-shadow-lifted flex items-center gap-3 border-2 border-white/20"
      >
        <Activity className="w-6 h-6 animate-pulse" />
        SIMULATE QUAKE
      </button>
      <p className="text-sb-text-soft text-[10px] uppercase tracking-widest font-bold bg-sb-ceramic/80 px-4 py-2 sb-pill backdrop-blur-sm border border-black/5">
        Click to trigger emergency response
      </p>
    </div>
  );
}
