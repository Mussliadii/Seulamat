import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Scan, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function CameraOverlay({ lang = 'id', isEmergency }: { lang?: 'id' | 'en' | 'aceh'; isEmergency?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [detected, setDetected] = useState(false);

  const labels = {
    id: {
      scanning: "MEMINDAI",
      capture: "Tangkap Hambatan",
      analysis: "Analisis AI: Jalan Aman",
      detected: "Reruntuhan Terdeteksi",
      blocked: "Jalan utama terhalang.",
      reporting: "Melaporkan ke Jaringan Penyelamat...",
      photo: "Foto"
    },
    en: {
      scanning: "SCANNING",
      capture: "Capture Obstacle",
      analysis: "AI Analysis: Road Clear",
      detected: "Debris Detected",
      blocked: "Obstruction blocking main route.",
      reporting: "Reporting to Rescue Network...",
      photo: "Photo"
    },
    aceh: {
      scanning: "MUPARIKSA",
      capture: "Eu Hambatan",
      analysis: "Analisis AI: Rot Aman",
      detected: "Runtoh Meuteumeu",
      blocked: "Rot utama meututup.",
      reporting: "Peugah bak Jaringan Meulindong...",
      photo: "Foto"
    }
  };

  const handleCapture = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setDetected(true);
    }, 2000);
  };

  return (
    <>
    <div className="absolute top-24 right-6 w-48 z-40">
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="relative bg-black rounded-2xl overflow-hidden border border-white/20 shadow-2xl aspect-[4/5]"
      >
        <div className="absolute inset-0 border-2 border-sb-accent/40 m-3 rounded-lg pointer-events-none" />
        <div className="absolute top-4 left-4 text-[9px] font-mono font-bold text-sb-accent tracking-widest">[ {labels[lang].scanning} ]</div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border border-dashed border-white/20 rounded-full animate-spin-slow" />
        
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full px-4 text-center">
          <button 
            onClick={() => setIsOpen(true)}
            className="w-full bg-sb-accent hover:bg-sb-house text-white text-[9px] font-black uppercase py-2 px-3 rounded-full shadow-lg transition-colors tracking-tighter"
          >
            {labels[lang].capture}
          </button>
        </div>
      </motion.div>
      <div className="mt-3 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center gap-2">
        <div className="w-2 h-2 bg-sb-gold rounded-full animate-pulse"></div>
        <span className="text-[10px] uppercase font-black text-white/60 tracking-wider">{labels[lang].analysis}</span>
      </div>
    </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950 sm:rounded-[3rem] overflow-hidden"
          >
            <div className="relative w-full h-full flex flex-col">
              <div className="flex-1 relative overflow-hidden bg-slate-900">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517089596392-db9a5e062cb1?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125 opacity-40" />
                
                <div className="absolute inset-10 border-2 border-white/20 rounded-3xl pointer-events-none">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-sb-gold rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-sb-gold rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-sb-gold rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-sb-gold rounded-br-xl" />
                </div>

                <AnimatePresence>
                  {scanning && (
                    <motion.div 
                      key="scanner"
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="absolute left-0 right-0 h-1 bg-sb-gold shadow-[0_0_20px_rgba(203,162,88,1)] z-10"
                    />
                  )}
                  {detected && (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600/20 border-2 border-red-500 rounded-2xl p-6 backdrop-blur-sm flex flex-col items-center gap-3"
                    >
                      <ShieldAlert className="w-12 h-12 text-red-500" />
                      <div className="text-center">
                        <h4 className="text-white font-black uppercase text-xl">{labels[lang].detected}</h4>
                        <p className="text-red-200 text-sm">{labels[lang].blocked}</p>
                      </div>
                      <div className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mt-2">
                        {labels[lang].reporting}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-center gap-8 z-20">
                  <button 
                    onClick={() => { setDetected(false); setIsOpen(false); }}
                    className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center text-white border border-slate-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={handleCapture}
                    disabled={scanning || detected}
                    className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1 group"
                  >
                    <div className="w-full h-full rounded-full bg-sb-gold group-active:scale-95 transition-transform" />
                  </button>
                  <button className="w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center text-white border border-slate-700">
                    <Scan className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="p-8 bg-slate-950 flex flex-col items-center gap-4">
                 <div className="flex gap-6">
                    <div className="flex flex-col items-center">
                       <span className="w-1 h-1 rounded-full bg-sb-gold mb-2" />
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">{labels[lang].photo}</span>
                    </div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest cursor-pointer">Video</span>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest cursor-pointer">Live View</span>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
