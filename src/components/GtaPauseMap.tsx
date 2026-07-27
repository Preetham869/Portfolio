import React, { useState } from 'react';
import { X, MapPin, Navigation, Crosshair, FolderKanban, Award, Briefcase, User, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSelectWaypoint: (tab: string) => void;
}

export const GtaPauseMap: React.FC<Props> = ({ isOpen, onClose, onSelectWaypoint }) => {
  const [selectedBlip, setSelectedBlip] = useState<string | null>('hero');

  if (!isOpen) return null;

  const mapBlips = [
    { id: 'hero', name: 'Safehouse - Preetham HQ', area: 'Vinewood Hills', tab: 'hero', x: 45, y: 35, icon: 'P', desc: 'Preetham profile & core developer dossier.' },
    { id: 'arsenal', name: 'Skill Arsenal Vault', area: 'Downtown Tech District', tab: 'arsenal', x: 30, y: 55, icon: 'W', desc: 'Weapon wheel skill arsenal & stack.' },
    { id: 'missions', name: 'Missions & Projects Showcase', area: 'Innovation Hub', tab: 'missions', x: 60, y: 48, icon: 'M', desc: 'Portfolio missions & project demonstrations.' },
    { id: 'career', name: 'Career Syndicate Timeline', area: 'Financial District', tab: 'career', x: 50, y: 70, icon: 'S', desc: 'Career timeline & reputation history.' },
    { id: 'certifications', name: 'GCP & Oracle Medals Vault', area: 'Tech Center', tab: 'certifications', x: 40, y: 80, icon: 'C', desc: 'Verified Google Cloud, OCI, and Security Medals.' },
    { id: 'contact', name: 'Direct Contact & Dispatch', area: 'Central Command', tab: 'contact', x: 75, y: 65, icon: 'B', desc: 'Direct contract submission & contact links.' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl text-white select-none flex flex-col font-sans animate-fadeIn">
      {/* Top Pause Menu Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-900/90 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-bold">
            <Navigation className="w-4 h-4" />
            <span>INTERACTIVE CYBER GRID MAP</span>
          </div>
          <h2 className="text-3xl font-black italic tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-rose-400 to-amber-200">
            PAUSE MENU • MAP & WAYPOINTS
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-3 bg-slate-800 hover:bg-rose-600 rounded-2xl transition-colors cursor-pointer border border-slate-700"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Map Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Map Canvas / Grid Area (9 Cols) */}
        <div className="lg:col-span-9 relative bg-slate-950 flex items-center justify-center p-8 overflow-hidden">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

          {/* SVG Map Coastline & Terrain Contours */}
          <div className="relative w-full max-w-4xl aspect-[16/10] bg-slate-900/80 border-2 border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Water */}
              <rect width="100" height="100" fill="#021427" />
              {/* Landmass */}
              <path d="M 15 10 Q 50 5, 85 15 C 95 40, 90 80, 75 95 C 40 100, 10 85, 10 50 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
              <path d="M 25 20 Q 55 15, 75 25 C 85 45, 80 75, 65 85 C 35 90, 20 75, 20 45 Z" fill="#1e293b" opacity="0.6" />

              {/* Highways & Roads */}
              <path d="M 20 50 Q 50 30 80 60" stroke="#38bdf8" strokeWidth="0.8" opacity="0.6" fill="none" />
              <path d="M 50 15 Q 45 50 55 85" stroke="#f59e0b" strokeWidth="0.8" opacity="0.6" fill="none" />
              <path d="M 30 75 L 70 25" stroke="#ec4899" strokeWidth="0.6" strokeDasharray="1 1" opacity="0.5" fill="none" />
            </svg>

            {/* Interactive Map Waypoint Pins */}
            {mapBlips.map(blip => {
              const isSelected = selectedBlip === blip.id;
              return (
                <button
                  key={blip.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedBlip(blip.id);
                  }}
                  style={{ left: `${blip.x}%`, top: `${blip.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20 ${
                    isSelected ? 'scale-125' : 'scale-100 hover:scale-110'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center font-black text-xs shadow-xl transition-all ${
                    isSelected ? 'bg-amber-400 text-slate-950 animate-bounce ring-4 ring-amber-400/50' : 'bg-rose-600 text-white'
                  }`}>
                    {blip.icon}
                  </div>
                  <span className="absolute left-1/2 -translate-x-1/2 top-9 bg-slate-950/90 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-slate-700 whitespace-nowrap text-amber-300 shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                    {blip.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Blip Details Sidebar (3 Cols) */}
        <div className="lg:col-span-3 bg-slate-900/90 border-l border-slate-800 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest border-b border-slate-800 pb-2">
              WAYPOINT LOCATIONS
            </h3>

            <div className="space-y-2">
              {mapBlips.map(blip => {
                const isSelected = selectedBlip === blip.id;
                return (
                  <button
                    key={blip.id}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedBlip(blip.id);
                    }}
                    className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400 border-white text-slate-950 font-bold shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-black">{blip.icon} • {blip.name}</span>
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <p className={`text-[10px] mt-1 ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                      {blip.area}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jump to Waypoint Button */}
          {selectedBlip && (
            <button
              onClick={() => {
                soundEngine.playCashRegister();
                const item = mapBlips.find(b => b.id === selectedBlip);
                if (item) {
                  onSelectWaypoint(item.tab);
                  onClose();
                }
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-slate-950 font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xl mt-4"
            >
              <span>FAST TRAVEL TO WAYPOINT</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
