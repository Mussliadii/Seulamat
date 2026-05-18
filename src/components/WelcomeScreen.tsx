import React from 'react';
import { motion } from 'motion/react';
import { Shield, Map as MapIcon, Zap } from 'lucide-react';

interface Props {
  onStartExplore: (lang: 'id' | 'en' | 'aceh') => void;
  onStartSimulation: (lang: 'id' | 'en' | 'aceh') => void;
}

export default function WelcomeScreen({ onStartExplore, onStartSimulation }: Props) {
  const [lang, setLang] = React.useState<'id' | 'en' | 'aceh'>('id');

  const content = {
    id: {
      title: 'SIAGA TSUNAMI',
      desc: 'Navigasi evakuasi mandiri berbasis AI untuk keselamatan Anda.',
      btnMap: 'JELAJAH PETA',
      btnSim: 'SIMULASI GEMPA'
    },
    en: {
      title: 'TSUNAMI READY',
      desc: 'AI-powered autonomous evacuation navigation for your safety.',
      btnMap: 'EXPLORE MAP',
      btnSim: 'QUAKE SIMULATION'
    },
    aceh: {
      title: 'MEUJANJI MEULINDONG',
      desc: 'Gemma 4 AI peuteuntee rot gisa nyang aman keu tanyoe ban mandum.',
      btnMap: 'KALON PETA',
      btnSim: 'SIMULASI GEUMPA'
    }
  };

  return (
    <div className="absolute inset-0 z-[100] bg-sb-cream flex flex-col items-center justify-between p-8 pb-16 text-sb-text font-sans">
      {/* Header */}
      <div className="w-full flex justify-between items-center mt-4">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-sb-green" />
          <span className="font-bold tracking-tight text-xl text-sb-green">SEULAMAT</span>
        </div>
        <div className="flex bg-sb-ceramic p-1 rounded-full border border-black/5">
          <button
            onClick={() => setLang('id')}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${lang === 'id' ? 'bg-sb-house text-white' : 'text-sb-text-soft'}`}
          >
            ID
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${lang === 'en' ? 'bg-sb-house text-white' : 'text-sb-text-soft'}`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('aceh')}
            className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${lang === 'aceh' ? 'bg-sb-house text-white' : 'text-sb-text-soft'}`}
          >
            ACEH
          </button>
        </div>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.1, 0.2] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -inset-4 bg-sb-accent/20 rounded-full blur-2xl"
          />
          <div className="w-28 h-28 bg-white rounded-[2rem] flex items-center justify-center sb-shadow-lifted">
            <Zap className="w-12 h-12 text-sb-accent" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-3 tracking-tight leading-none text-sb-green">
          {content[lang].title}
        </h1>
        <p className="text-sb-text-soft text-sm max-w-[240px] leading-relaxed font-medium">
          {content[lang].desc}
        </p>
      </div>

      {/* Actions */}
      <div className="w-full flex flex-col gap-3">
        <button
          onClick={() => onStartExplore(lang)}
          className="sb-pill w-full border-2 border-sb-accent py-4 flex items-center justify-center gap-3 bg-transparent hover:bg-sb-accent/5"
        >
          <MapIcon className="w-5 h-5 text-sb-accent" />
          <span className="font-bold text-sm tracking-tight text-sb-accent">
            {content[lang].btnMap}
          </span>
        </button>

        <button
          onClick={() => onStartSimulation(lang)}
          className="sb-pill w-full bg-sb-accent py-4 flex items-center justify-center gap-3 sb-shadow-lifted"
        >
          <Zap className="w-5 h-5 text-white" />
          <span className="font-bold text-white text-sm tracking-tight">
            {content[lang].btnSim}
          </span>
        </button>
      </div>

      {/* Footer */}
      <div className="text-[10px] font-semibold text-sb-text-soft/40 tracking-wider uppercase">
        Gemma 4 Edge Engine <span className="text-sb-gold">v1.0.2</span>
      </div>
    </div>
  );
}
