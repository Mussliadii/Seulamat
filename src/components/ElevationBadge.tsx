import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mountain } from 'lucide-react';

export default function ElevationBadge({ lang = 'id' }: { lang?: 'id' | 'en' | 'aceh' }) {
  const [elevation, setElevation] = useState(5);
  const target = 25;

  const labels = {
    id: { current: "Elevasi Saat Ini", target: "Target Aman" },
    en: { current: "Current Elevation", target: "Target Safety" },
    aceh: { current: "Ketinggian Jinoe", target: "Tujuan Aman" }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setElevation((prev) => {
        if (prev >= target) return target;
        return +(prev + 0.1).toFixed(1);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const progress = (elevation / target) * 100;

  return (
    <div className="absolute top-24 left-6 z-40 flex flex-col gap-4">
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-black/60 backdrop-blur-md border-l-4 border-[#FFD700] p-4 rounded-r-xl shadow-2xl w-48"
      >
        <p className="text-[10px] uppercase tracking-widest text-[#FFD700] font-black flex items-center gap-2">
          <Mountain className="w-3 h-3" /> {labels[lang].current}
        </p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-mono font-black text-white leading-none">{elevation}</span>
          <span className="text-xl opacity-60 text-white font-mono leading-none">m</span>
        </div>
      </motion.div>

      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-black/60 backdrop-blur-md border-l-4 border-sb-accent p-4 rounded-r-xl shadow-2xl w-48"
      >
        <p className="text-[10px] uppercase tracking-widest text-sb-accent font-black">{labels[lang].target}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-mono font-black text-white leading-none">{target}</span>
          <span className="text-xl opacity-60 text-white font-mono leading-none">m</span>
        </div>
        <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-sb-accent"
            transition={{ type: "spring", stiffness: 50 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
