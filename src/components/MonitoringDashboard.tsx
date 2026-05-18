import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Activity, Radio } from 'lucide-react';

interface Props {
  onTrigger: () => void;
}

export default function MonitoringDashboard({ onTrigger }: Props) {
  return (
    <div className="absolute inset-0 z-[80] bg-[#0A0A0A] flex flex-col items-center justify-center p-6 text-center">
      {/* Animated Pulse Ring */}
      <div className="relative mb-8">
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute inset-0 bg-blue-500/20 rounded-full"
        />
        <div className="w-24 h-24 bg-blue-500/10 border-2 border-blue-500/30 rounded-full flex items-center justify-center">
          <ShieldCheck className="w-12 h-12 text-blue-400" />
        </div>
      </div>

      <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase leading-none">Seulamat Active</h1>
      <p className="text-blue-400 font-mono text-[8px] uppercase tracking-[0.3em] mb-10">Nodes: 111,647 | Sector: Banda Aceh</p>

      {/* Mini Sensor Stats */}
      <div className="grid grid-cols-2 gap-3 w-full mb-10">
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
          <Activity className="w-6 h-6 text-blue-400 mb-2" />
          <div className="text-[7px] text-white/40 uppercase font-black tracking-widest mb-1">Seismic Activity</div>
          <div className="text-xl font-mono font-black text-white">0.12 <span className="text-[10px] opacity-50">SR</span></div>
        </div>
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
          <Radio className="w-6 h-6 text-blue-400 mb-2" />
          <div className="text-[7px] text-white/40 uppercase font-black tracking-widest mb-1">BMKG Link</div>
          <div className="text-xl font-mono font-black text-green-400">ACTIVE</div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 w-full">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onTrigger}
          className="w-full bg-white text-black py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-blue-400 transition-all"
        >
          Test Response System
        </motion.button>
      </div>

      <div className="absolute bottom-10 flex items-center gap-2 text-white/20">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[8px] font-black uppercase tracking-widest">Cloud Sync: Active (Priority 1)</span>
      </div>
    </div>
  );
}
