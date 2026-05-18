/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import InteractiveMap from './components/Map';
import StatusBar from './components/StatusBar';
import AIPanel from './components/AIPanel';
import ElevationBadge from './components/ElevationBadge';
import CameraOverlay from './components/CameraOverlay';
import WelcomeScreen from './components/WelcomeScreen';
import { ArrowLeft } from 'lucide-react';
import { initGemmaEngine } from './lib/gemma-engine';

export default function App() {
  const [appState, setAppState] = useState<'welcome' | 'active'>('welcome');
  const [lang, setLang] = useState<'id' | 'en' | 'aceh'>('id');
  const [isEmergency, setIsEmergency] = useState(false);
  const [showQuakeEffect, setShowQuakeEffect] = useState(false);
  const [showInstruction, setShowInstruction] = useState(false);
  const [isBatterySaver, setIsBatterySaver] = useState(false);
  const [isMeshActive, setIsMeshActive] = useState(true);

  useEffect(() => {
    // START PURE OFFLINE GEMMA ENGINE
    initGemmaEngine();
  }, []);

  const startExplore = (selectedLang: 'id' | 'en' | 'aceh') => {
    setLang(selectedLang);
    setAppState('active');
    setIsEmergency(false);
  };

  const startSimulation = (selectedLang: 'id' | 'en' | 'aceh') => {
    setLang(selectedLang);
    setAppState('active');
    handleTrigger();
  };

  const handleTrigger = () => {
    setIsEmergency(true);
    setShowQuakeEffect(true);
    // Simulate Mesh Network activation during disaster
    setIsMeshActive(true);
    setTimeout(() => {
      setShowQuakeEffect(false);
      setShowInstruction(true);
    }, 3000);
    setTimeout(() => setShowInstruction(false), 8000);
  };

  return (
    <div className="fixed inset-0 bg-[#050505] flex items-center justify-center p-4 overflow-hidden font-sans">
      {/* Android Screen Container */}
      <div className={`relative w-[360px] h-[800px] bg-black shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden border-2 border-white/5 rounded-[2rem] ${showQuakeEffect ? 'animate-[shake_0.2s_infinite]' : ''}`}>
        
        {appState === 'welcome' ? (
          <WelcomeScreen 
            onStartExplore={startExplore} 
            onStartSimulation={startSimulation} 
          />
        ) : (
          <>
            {/* LAYER 1: BASE MAP */}
            <div className="absolute inset-0 z-10">
              <InteractiveMap isEmergency={isEmergency} isBatterySaver={isBatterySaver} />
            </div>

            {/* LAYER 2: INTERACTIVE UI */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              <div className="absolute top-0 left-0 right-0 p-4 flex items-center gap-3 pointer-events-auto z-50">
                <button 
                  onClick={() => setAppState('welcome')}
                  className="w-10 h-10 bg-black/50 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1">
                  <StatusBar lang={lang} isMeshActive={isMeshActive} isBatterySaver={isBatterySaver} onToggleBattery={() => setIsBatterySaver(!isBatterySaver)} />
                </div>
              </div>

              {isEmergency && (
                <>
                  <div className="absolute top-28 right-4 pointer-events-auto z-50">
                    <ElevationBadge lang={lang} />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 pointer-events-auto z-50">
                    <AIPanel isEmergency={isEmergency} lang={lang} onSOS={() => alert('SOS Sent via Mesh Network!')} />
                  </div>
                  
                  <CameraOverlay isEmergency={isEmergency} lang={lang} />
                </>
              )}

              {/* Back to Welcome Button (Hidden for Video but useful) */}
              {!isEmergency && (
                <button 
                  onClick={() => setAppState('welcome')}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-2 bg-white/10 text-white/40 rounded-full text-[10px] font-bold pointer-events-auto"
                >
                  EXIT TO MENU
                </button>
              )}
            </div>
          </>
        )}

        {/* LAYER 3: OVERLAYS */}
        <AnimatePresence>
          {showInstruction && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-[100] bg-sb-house/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center pointer-events-none"
            >
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-20 h-20 bg-sb-gold/20 rounded-full flex items-center justify-center mb-6 border-2 border-sb-gold shadow-[0_0_30px_rgba(203,162,88,0.5)]"
              >
                <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin" />
              </motion.div>
              <h1 className="text-3xl font-bold text-white mb-4 leading-tight uppercase tracking-tight">
                {lang === 'id' && 'Ikuti Jalur Kuning'}
                {lang === 'en' && 'Follow the Yellow Path'}
                {lang === 'aceh' && 'Seutot Rot Kuneng'}
              </h1>
              <div className="w-24 h-1 bg-sb-gold mb-4 shadow-[0_0_10px_#cba258]" />
              <p className="text-sb-gold font-bold text-[10px] tracking-widest uppercase">Gemma 4: ACTIVE</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Android Navigation Bar Decor */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full z-[60]" />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shake {
          0% { transform: translate(1px, 1px); }
          25% { transform: translate(-2px, -1px); }
          50% { transform: translate(-1px, 2px); }
          75% { transform: translate(2px, 1px); }
          100% { transform: translate(1px, -2px); }
        }
      `}} />
    </div>
  );
 }

