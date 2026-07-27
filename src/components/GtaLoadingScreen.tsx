import React, { useState, useEffect } from 'react';
import { Play, Brain, Sparkles, Volume2, Radio } from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  onEnter: () => void;
  characterName: string;
}

const TIPS = [
  "TIP: Hold TAB or click the WEAPON WHEEL button to inspect Preetham's skill arsenal.",
  "TIP: Open the CyberComm Terminal (P) to send direct messages, trigger cheats, or view stats.",
  "TIP: Click the Wanted Stars at top right to test security response siren effects.",
  "TIP: Type 'PANZER' or 'MAKEITRAIN' anywhere to trigger secret developer cheat codes!",
  "TIP: Preetham can edit portfolio content using the ADMIN CUSTOMIZER button at top right.",
  "TIP: Tune into 'VCR SYNTHWAVE' or 'RADIO CYBER BEATS' using the Radio Station player!"
];

export const GtaLoadingScreen: React.FC<Props> = ({ onEnter, characterName }) => {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [artIndex, setArtIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setReady(true);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    const tipTimer = setInterval(() => {
      setTipIndex(prev => (prev + 1) % TIPS.length);
    }, 3500);

    const artTimer = setInterval(() => {
      setArtIndex(prev => (prev + 1) % 3);
    }, 4000);

    return () => {
      clearInterval(timer);
      clearInterval(tipTimer);
      clearInterval(artTimer);
    };
  }, []);

  const handleStart = () => {
    soundEngine.playCashRegister();
    soundEngine.playRadioStation('synthwave');
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Background Poster Slideshow with GTA Art Aesthetic */}
      <div className="absolute inset-0 z-0">
        <div className={`absolute inset-0 transition-opacity duration-1000 ${artIndex === 0 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/20 via-slate-900 to-slate-950 flex items-center justify-center">
            {/* SVG Illustration of Los Santos Sunset & Supercar Silhouette */}
            <svg className="w-full h-full object-cover opacity-60" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="sunGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#facc15" />
                </linearGradient>
                <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="40%" stopColor="#31103f" />
                  <stop offset="80%" stopColor="#831843" />
                  <stop offset="100%" stopColor="#be123c" />
                </linearGradient>
              </defs>
              <rect width="1200" height="800" fill="url(#skyGrad)" />
              <circle cx="600" cy="400" r="180" fill="url(#sunGrad)" opacity="0.8" />
              {/* Palm trees silhouettes */}
              <path d="M 100 800 Q 120 500 200 300 Q 250 200 280 150 M 280 150 Q 220 180 150 160 M 280 150 Q 340 160 380 200 M 280 150 Q 320 100 350 50 M 280 150 Q 220 110 180 80" stroke="#0f172a" strokeWidth="8" fill="none" />
              <path d="M 1000 800 Q 980 480 900 250 M 900 250 Q 820 280 750 260 M 900 250 Q 960 270 1020 300 M 900 250 Q 940 180 980 130" stroke="#0f172a" strokeWidth="10" fill="none" />
              {/* Skyline */}
              <polygon points="300,800 300,500 350,500 350,800" fill="#090d16" />
              <polygon points="360,800 360,420 420,420 420,800" fill="#0f172a" />
              <polygon points="430,800 430,350 480,320 530,350 530,800" fill="#090d16" />
              <polygon points="540,800 540,460 620,460 620,800" fill="#0f172a" />
              <polygon points="630,800 630,380 700,380 700,800" fill="#090d16" />
            </svg>
          </div>
        </div>

        <div className={`absolute inset-0 transition-opacity duration-1000 ${artIndex === 1 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
          <div className="w-full h-full bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 flex items-center justify-center">
            <svg className="w-full h-full object-cover opacity-50" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
              <rect width="1200" height="800" fill="#030712" />
              <path d="M 0 600 L 1200 600 L 1200 800 L 0 800 Z" fill="#090d16" />
              {/* Neon Grid */}
              <g stroke="#ec4899" strokeWidth="1" opacity="0.3">
                <line x1="0" y1="600" x2="1200" y2="600" />
                <line x1="0" y1="650" x2="1200" y2="650" />
                <line x1="0" y1="720" x2="1200" y2="720" />
                <line x1="600" y1="600" x2="600" y2="800" />
                <line x1="600" y1="600" x2="200" y2="800" />
                <line x1="600" y1="600" x2="1000" y2="800" />
              </g>
            </svg>
          </div>
        </div>

        <div className={`absolute inset-0 transition-opacity duration-1000 ${artIndex === 2 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
          <div className="w-full h-full bg-gradient-to-bl from-slate-900 via-violet-950 to-slate-950 flex items-center justify-center opacity-70">
            <div className="text-center p-8 border-4 border-amber-400/30 rounded-3xl bg-slate-900/60 backdrop-blur-md max-w-lg">
              <Brain className="w-20 h-20 mx-auto text-[#f7ea00] animate-pulse mb-4" />
              <h2 className="text-3xl font-black uppercase tracking-widest text-[#f7ea00]">AI & MACHINE LEARNING DIVISION</h2>
              <p className="text-[#f7ea00] mt-2 font-mono text-sm">LEAD ARCHITECT: {characterName.toUpperCase()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Header Branding */}
      <div className="relative z-20 p-8 flex justify-between items-start">
        <div>
          <div className="inline-block bg-[#f7ea00] text-black px-3.5 py-1 font-black italic uppercase text-xs tracking-widest shadow-lg">
            PORTFOLIO EDITION
          </div>
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black italic uppercase leading-none"
            style={{ 
              fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              color: '#f7ea00',
              WebkitTextStroke: '2.5px #000',
              paintOrder: 'stroke fill',
              textShadow: '4px 4px 0px #000, 0 0 40px rgba(247,234,0,0.4)',
              letterSpacing: '0.05em',
              lineHeight: '1.15'
            }}
          >
            INTERACTIVE AI<br className="md:hidden" />{' '}PORTFOLIO
          </h1>
          <p 
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black uppercase italic tracking-wider mt-3"
            style={{
              color: '#f7ea00',
              textShadow: '2px 2px 0px #000, 0 0 20px rgba(247,234,0,0.3)',
              letterSpacing: '0.06em'
            }}
          >
            STARRING <span className="underline decoration-2 underline-offset-4">{characterName.toUpperCase()}</span>
          </p>
        </div>

        <div className="bg-neutral-900 border-2 border-neutral-800 backdrop-blur-md p-3 flex items-center gap-3">
          <Radio className="w-5 h-5 text-[#f7ea00] animate-spin" style={{ animationDuration: '4s' }} />
          <div>
            <p className="text-xs font-mono text-neutral-400 uppercase font-bold">Radio Station</p>
            <p className="text-sm font-black text-[#f7ea00]">VCR SYNTHWAVE 103.5 FM</p>
          </div>
        </div>
      </div>

      {/* Center Poster Title Badge */}
      <div className="relative z-20 px-8 flex-1 flex flex-col justify-center items-start max-w-2xl">
        <div className="bg-[#0a0a0a]/90 border-4 border-[#f7ea00] p-6 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-black">
            <Sparkles className="w-4 h-4" />
            <span>AI & ML DEVELOPER DOSSIER</span>
          </div>
          <h2 
            className="text-2xl md:text-3xl font-impact font-black italic uppercase tracking-tight text-[#f7ea00]"
            style={{ 
              WebkitTextStroke: '1.5px #000',
              paintOrder: 'stroke fill',
              textShadow: '2px 2px 0px #000',
              letterSpacing: '0.04em'
            }}
          >
            FULL STACK & AI ML ARCHITECT
          </h2>
          <p className="text-[#ccc] text-sm leading-relaxed font-medium">
            Welcome to Preetham's Interactive Portfolio. Explore AI application designs, project heists, skill weapon wheel, GCP/OCI credentials, and interactive terminal.
          </p>
        </div>
      </div>

      {/* Bottom Loading Bar & Enter Button */}
      <div className="relative z-20 p-8 bg-gradient-to-t from-black via-black/90 to-transparent space-y-4">
        {/* Tip text */}
        <div className="min-h-[28px] text-xs font-mono text-[#f7ea00] tracking-wide flex items-center gap-2">
          <span className="bg-red-600 text-white px-2 py-0.5 text-[10px] font-black uppercase">SYS TIP</span>
          <span>{TIPS[tipIndex]}</span>
        </div>

        {/* Progress Bar or Start Button */}
        <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="w-full flex-1">
            <div className="flex justify-between text-xs font-black font-mono text-neutral-400 mb-1">
              <span>INITIALIZING GAME ASSETS & SYNTH ENGINES...</span>
              <span className="text-[#f7ea00]">{progress}%</span>
            </div>
            <div className="w-full h-4 bg-neutral-900 border-2 border-neutral-700 p-0.5">
              <div 
                className="h-full bg-[#f7ea00] transition-all duration-100 ease-out shadow-[0_0_15px_rgba(247,234,0,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={!ready}
            className={`w-full md:w-auto px-8 py-4 font-black italic text-lg uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl ${
              ready
                ? 'bg-[#f7ea00] hover:bg-[#e0d400] text-black scale-105 hover:scale-110 cursor-pointer shadow-[0_0_25px_rgba(247,234,0,0.6)] animate-pulse'
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed opacity-60'
            }`}
          >
            <Play className="w-6 h-6 fill-current" />
            <span>{ready ? 'ENTER INTERACTIVE PORTFOLIO' : 'LOADING ASSETS...'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
