import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wifi, Battery, Share2, ZapOff } from 'lucide-react';

export default function StatusBar({ 
  lang = 'id', 
  isMeshActive = true, 
  isBatterySaver = false,
  onToggleBattery
}: { 
  lang?: 'id' | 'en' | 'aceh', 
  isMeshActive?: boolean,
  isBatterySaver?: boolean,
  onToggleBattery?: () => void
}) {
  const [timer, setTimer] = useState(720); // 12 minutes in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const labels = {
    id: { alert: "SIAGA TSUNAMI", eta: "ETA:", mesh: "P2P MESH AKTIF" },
    en: { alert: "TSUNAMI ALERT", eta: "ETA:", mesh: "P2P MESH ACTIVE" },
    aceh: { alert: "SIAGA GEUMPA", eta: "WATEE:", mesh: "MESH AKTIF" }
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-50">
      {/* OS Status Bar Mock */}
      <div className="flex justify-between items-center px-6 py-2 bg-transparent">
        <div className="flex items-center gap-3">
          <span className="text-white text-[10px] font-bold">9:41</span>
          {isMeshActive && (
            <div className="flex items-center gap-1 bg-sb-accent/40 px-2 py-0.5 rounded-full border border-sb-accent/30 animate-pulse">
              <Share2 className="w-2.5 h-2.5 text-sb-accent" />
              <span className="text-[7px] font-black text-white leading-none uppercase tracking-widest">{labels[lang].mesh}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onToggleBattery} className={`p-1 rounded-md transition-colors ${isBatterySaver ? 'bg-sb-gold text-sb-house' : 'text-white/40'}`}>
            <ZapOff className="w-3 h-3" />
          </button>
          <Wifi className="w-3 h-3 text-white" />
          <Battery className={`w-3 h-3 ${isBatterySaver ? 'text-sb-gold' : 'text-white'}`} />
        </div>
      </div>

      {/* App Alert Bar */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`h-14 flex items-center justify-between px-6 shadow-xl z-50 transition-colors duration-500 ${isBatterySaver ? 'bg-sb-house' : 'bg-emergency-red'}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
          <span className="text-lg font-bold tracking-tight uppercase text-white">
            {labels[lang].alert}
          </span>
        </div>
        
        <div className="bg-white/20 px-4 py-1 sb-pill border border-white/20 flex items-center gap-2">
          <span className="text-[9px] font-bold opacity-80 text-white">{labels[lang].eta}</span>
          <span className="text-lg font-bold text-white tracking-tight leading-none">
            {formatTime(timer)}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
