import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Zap, Camera, Upload, AlertCircle, Heart, Send } from 'lucide-react';
import { gemmaLocalInference, getEngineStatus } from '../lib/gemma-engine';

export default function AIPanel({ 
  isEmergency, 
  lang = 'id',
  onSOS
}: { 
  isEmergency: boolean, 
  lang?: 'id' | 'en' | 'aceh',
  onSOS?: () => void
}) {
  const [isListening, setIsListening] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [engineState, setEngineState] = useState(getEngineStatus());

  useEffect(() => {
    const interval = setInterval(() => {
      setEngineState(getEngineStatus());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const steps = {
    id: [
      "Gempa terdeteksi! Segera tinggalkan wilayah pesisir.",
      "Gunakan Jl. Syiah Kuala ke arah USK. Hindari Jembatan Lamnyong yang padat.",
      "Waktu tersisa: 15 menit sebelum gelombang mencapai daratan.",
      "Shelter terdekat: Gedung ICT Syiah Kuala (Lantai 3)."
    ],
    en: [
      "Earthquake detected! Leave coastal areas immediately.",
      "Use Jl. Syiah Kuala towards USK. Avoid the crowded Lamnyong Bridge.",
      "Time remaining: 15 mins before wave hits.",
      "Nearest Shelter: Syiah Kuala ICT Building (3rd Floor)."
    ],
    aceh: [
      "Geumpa ka meuteumeu! Bagah-bagah gisa nibak pante.",
      "Jak u rot Syiah Kuala u USK. Neupeujioh nibak titi Lamnyong nyang ka meujeujai.",
      "Watee nyang na: 15 minet leubeh goh alon raya troh u darat.",
      "Teumpat teulindong: Gedung ICT Syiah Kuala (Lantai 3)."
    ]
  };

  useEffect(() => {
    setCurrentMessage(steps[lang][0]);
  }, [lang]);

  // STT Implementation
  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Speech recognition not supported");
      return;
    }
    
    // @ts-ignore
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = lang === 'id' ? 'id-ID' : (lang === 'en' ? 'en-US' : 'id-ID');
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setChatInput(text);
      setIsListening(false);
      handleSend(text); // Auto send after voice
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const handleSend = async (manualInput?: string) => {
    const input = manualInput || chatInput;
    if (!input) return;
    
    const userMsg = input.toLowerCase();
    setChatInput('');
    setIsLoading(true);
    
    // PURE OFFLINE GEMMA INFERENCE
    const result = await gemmaLocalInference(userMsg, lang);
    
    setCurrentMessage(result.text);
    setIsLoading(false);
  };

  const sosText = {
    id: "KIRIM SOS",
    en: "SEND SOS",
    aceh: "KIREM SOS"
  };

  const medText = {
    id: "B+ | TANPA ALERGI",
    en: "B+ | NO ALLERGIES",
    aceh: "B+ | HANA ALERGI"
  };

  const survivalModeText = {
    id: "Mode Bertahan Offline",
    en: "Offline Survival Mode",
    aceh: "Mode Meulindong Offline"
  };

  return (
    <div className={`relative w-full transition-all duration-700 ${isEmergency ? 'h-[280px]' : 'h-0 opacity-0 overflow-hidden'}`}>
      
      {/* MEDICAL & SOS BAR */}
      <div className="absolute -top-14 left-4 right-4 flex justify-between items-center z-50">
        <div className="bg-sb-house/80 backdrop-blur-md px-3 py-1.5 sb-pill border border-white/10 flex items-center gap-2">
           <Heart className="w-3 h-3 text-red-500 fill-red-500" />
           <span className="text-[9px] font-bold text-white uppercase tracking-tighter">{medText[lang]}</span>
        </div>
        <button 
          onClick={onSOS}
          className="bg-emergency-red px-4 py-1.5 sb-pill border-2 border-white/20 flex items-center gap-2 shadow-[0_0_20px_rgba(200,32,20,0.5)] active:scale-95 transition-transform"
        >
           <AlertCircle className="w-3 h-3 text-white" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">{sosText[lang]}</span>
        </button>
      </div>

      {/* SCAN OVERLAY */}
      <AnimatePresence>
        {isScanning && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute -top-[500px] left-4 right-4 h-[400px] bg-sb-house rounded-[2rem] border-2 border-sb-accent overflow-hidden z-[100] shadow-2xl pointer-events-auto"
          >
            <div className="absolute inset-0 bg-sb-house flex flex-col">
               <div className="flex-1 relative flex items-center justify-center p-8">
                  <div className="absolute inset-0 border-[20px] border-sb-house/60 z-10" />
                  <div className="w-full h-full border-2 border-dashed border-sb-accent/40 rounded-xl flex items-center justify-center">
                    <Camera className="w-12 h-12 text-sb-accent animate-pulse" />
                  </div>
               </div>
               <div className="h-24 bg-white/5 border-t border-white/10 flex items-center justify-center gap-6 px-6">
                  <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Upload className="w-5 h-5 text-white" />
                  </button>
                  <button className="w-16 h-16 rounded-full bg-white border-4 border-white/20" />
                  <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-[10px]">
                    OFF
                  </button>
               </div>
            </div>
            <button 
              onClick={() => setIsScanning(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-50"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Panel Content */}
      <div className="absolute inset-0 bg-sb-house border-t border-white/10 p-6 pt-8 flex flex-col gap-4">
        
        {/* AI MESSAGE BOX */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-sb-accent/20 border border-sb-accent/30 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-sb-accent" />
            </div>
            <div className="flex flex-col gap-1 w-full">
              <div className="flex justify-between items-center w-full">
                <div className="flex items-center gap-2">
                  <div className="text-[10px] font-bold text-sb-gold tracking-[0.1em] uppercase opacity-90">Gemma 4 Edge AI</div>
                  {/* ENGINE STATUS BADGE */}
                  <div className={`px-1.5 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest flex items-center gap-1 ${
                    engineState === 'ready' ? 'bg-sb-accent text-white' : 
                    engineState === 'loading' ? 'bg-sb-gold text-sb-house animate-pulse' : 
                    'bg-white/10 text-white/40'
                  }`}>
                    <div className={`w-1 h-1 rounded-full ${engineState === 'ready' ? 'bg-white animate-ping' : 'bg-current'}`} />
                    {engineState}
                  </div>
                </div>
                <div className={`px-2 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-wider ${isEmergency ? 'bg-sb-gold/20 text-sb-gold border border-sb-gold/30' : 'bg-sb-cream/10 text-white/40'}`}>
                  {survivalModeText[lang]}
                </div>
              </div>
              {isLoading ? (
                <div className="flex gap-1 mt-2">
                  <div className="w-1.5 h-1.5 bg-sb-gold rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-1.5 h-1.5 bg-sb-gold rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-1.5 h-1.5 bg-sb-gold rounded-full animate-bounce" />
                </div>
              ) : (
                <p className="text-white text-[14px] font-medium leading-tight">
                  {currentMessage}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* INPUT ACTIONS */}
        <div className="flex items-end gap-3">
          <button 
            onClick={() => setIsScanning(true)}
            className="w-12 h-12 sb-pill bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors pointer-events-auto"
          >
            <Camera className="w-5 h-5 text-white/80" />
          </button>
          
          <div className="flex-1 h-12 sb-pill bg-white/5 border border-white/10 px-5 flex items-center text-white pointer-events-auto">
            <input 
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={
                lang === 'id' ? 'Tulis pesan...' : 
                lang === 'en' ? 'Type message...' : 
                'Tuleh peurintah...'
              }
              className="bg-transparent w-full text-xs outline-none text-white placeholder:text-white/30 font-medium"
            />
          </div>

          <div className="flex flex-col gap-2 items-center pointer-events-auto">
            {/* MIC BUTTON (ELEVATED) */}
            <button 
              onClick={startListening}
              className={`w-10 h-10 sb-pill border flex items-center justify-center transition-all ${isListening ? 'bg-emergency-red border-emergency-red animate-pulse' : 'bg-white/10 border-white/10 shadow-lg'}`}
            >
              <Mic className={`w-4 h-4 ${isListening ? 'text-white' : 'text-white/60'}`} />
            </button>

            {/* SEND BUTTON (MAIN ACTION) */}
            <button 
              onClick={() => handleSend()}
              disabled={!chatInput}
              className={`w-12 h-12 sb-pill flex items-center justify-center transition-all shadow-xl ${chatInput ? 'bg-sb-accent border-sb-accent scale-100' : 'bg-white/5 border-white/5 scale-95 opacity-50'}`}
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
