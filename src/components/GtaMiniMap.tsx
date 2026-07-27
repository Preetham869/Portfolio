import React, { useState } from 'react';
import { Navigation, MapPin, Maximize2, Shield, Heart } from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenPauseMap: () => void;
  health: number;
  armor: number;
}

export const GtaMiniMap: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  onOpenPauseMap,
  health,
  armor
}) => {
  const [isZoomed, setIsZoomed] = useState(false);

  // Blip positions on mini-map radar
  const blips = [
    { id: 'hero', label: 'P', tab: 'hero', x: 50, y: 50, color: 'bg-[#f7ea00] text-black font-black' },
    { id: 'arsenal', label: 'W', tab: 'arsenal', x: 25, y: 30, color: 'bg-rose-500 text-white font-bold' },
    { id: 'missions', label: 'H', tab: 'missions', x: 75, y: 25, color: 'bg-[#f7ea00] text-black font-bold' },
    { id: 'career', label: 'S', tab: 'career', x: 20, y: 70, color: 'bg-cyan-400 text-black font-bold' },
    { id: 'certifications', label: 'M', tab: 'certifications', x: 50, y: 80, color: 'bg-emerald-500 text-white font-bold' },
    { id: 'contact', label: 'B', tab: 'contact', x: 80, y: 75, color: 'bg-purple-500 text-white font-bold' }
  ];

  return (
    <div className="fixed bottom-4 left-4 z-30 select-none">
      <div className="relative group">
        {/* Outer Circular Radar Container */}
        <div 
          className={`relative rounded-full border-4 border-[#f7ea00] bg-black shadow-2xl overflow-hidden transition-all duration-300 ${
            isZoomed ? 'w-56 h-56' : 'w-40 h-40 md:w-44 md:h-44'
          }`}
        >
          {/* Circular Grid Lines & Crosshair */}
          <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:12px_12px] opacity-60" />
          <div className="absolute inset-0 border border-[#f7ea00]/30 rounded-full" />
          <div className="absolute inset-4 border border-[#f7ea00]/20 rounded-full" />
          <div className="absolute inset-8 border border-[#f7ea00]/10 rounded-full" />

          {/* Compass Directions N, S, E, W */}
          <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black text-[#f7ea00]">N</span>
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black text-neutral-500">S</span>
          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[9px] font-mono font-black text-neutral-500">E</span>
          <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[9px] font-mono font-black text-neutral-500">W</span>

          {/* Simulated Los Santos Water & Land Contour SVG */}
          <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100">
            <path d="M 0 0 C 30 10, 40 40, 10 90 L 0 100 Z" fill="#0284c7" />
            <path d="M 60 0 C 70 30, 90 40, 100 80 L 100 0 Z" fill="#0284c7" />
            {/* Roads */}
            <path d="M 10 50 Q 50 40 90 60" stroke="#444" strokeWidth="2.5" fill="none" />
            <path d="M 50 10 Q 45 50 55 90" stroke="#444" strokeWidth="2.5" fill="none" />
            <path d="M 20 20 L 80 80" stroke="#555" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
          </svg>

          {/* Pulsing Radar Sweeper Ring */}
          <div className="absolute inset-0 rounded-full border-t-2 border-[#f7ea00] animate-spin" style={{ animationDuration: '6s' }} />

          {/* Interactive Blips */}
          {blips.map(blip => (
            <button
              key={blip.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(blip.tab);
              }}
              style={{ left: `${blip.x}%`, top: `${blip.y}%` }}
              title={`Waypoint: ${blip.id.toUpperCase()}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-md transition-transform hover:scale-125 cursor-pointer z-10 ${
                blip.color
              } ${activeTab === blip.tab ? 'ring-2 ring-white animate-bounce' : 'opacity-80'}`}
            >
              {blip.label}
            </button>
          ))}

          {/* Player Arrow Marker at Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <div className="w-3.5 h-3.5 bg-[#f7ea00] rotate-45 border border-black shadow-[0_0_8px_rgba(247,234,0,1)]" />
          </div>
        </div>

        {/* Bottom Radar Controls Bar */}
        <div className="mt-1 flex items-center justify-between gap-2 bg-black/90 border border-[#f7ea00] px-2 py-1 shadow-lg text-[10px] font-mono text-neutral-300">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#f7ea00]" />
            <span className="font-black uppercase text-[#f7ea00]">{activeTab.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              title="Toggle Radar Zoom"
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white cursor-pointer"
            >
              <Navigation className="w-3 h-3" />
            </button>
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenPauseMap();
              }}
              title="Open Pause Map"
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white cursor-pointer flex items-center gap-0.5 font-bold"
            >
              <Maximize2 className="w-3 h-3 text-emerald-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
