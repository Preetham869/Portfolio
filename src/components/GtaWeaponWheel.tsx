import React, { useState, useEffect } from 'react';
import { X, Crosshair, Zap, Shield, Sparkles, Check, ChevronRight } from 'lucide-react';
import { WeaponSkill } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  weapons: WeaponSkill[];
  selectedWeapon: WeaponSkill | null;
  onSelectWeapon: (weapon: WeaponSkill) => void;
}

export const GtaWeaponWheel: React.FC<Props> = ({
  isOpen,
  onClose,
  weapons,
  selectedWeapon,
  onSelectWeapon
}) => {
  const [hoveredWeapon, setHoveredWeapon] = useState<WeaponSkill | null>(selectedWeapon || weapons[0] || null);

  useEffect(() => {
    if (selectedWeapon) {
      setHoveredWeapon(selectedWeapon);
    }
  }, [selectedWeapon]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape' || e.key === 'Tab') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = hoveredWeapon || selectedWeapon || weapons[0];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4 select-none animate-fadeIn">
      {/* Top Bar Header */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-center text-white">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-widest font-bold">
            <Crosshair className="w-4 h-4" />
            <span>ARSENAL SELECTION WHEEL</span>
          </div>
          <h2 className="text-3xl font-black italic tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500">
            PREETAM'S TECH ARSENAL
          </h2>
        </div>

        <button
          onClick={onClose}
          className="p-3 bg-slate-900 border border-slate-700 hover:bg-rose-600/80 rounded-2xl text-white transition-all cursor-pointer shadow-lg"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-12">
        {/* Radial Radial Wheel Display (Left/Center 7 cols) */}
        <div className="lg:col-span-7 flex justify-center items-center relative min-h-[380px] md:min-h-[440px]">
          {/* Wheel Outer Background Ring */}
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-slate-800/80 bg-slate-900/60 backdrop-blur-md relative flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-4 rounded-full border border-amber-500/20" />
            <div className="absolute inset-16 rounded-full border border-amber-500/10" />

            {/* Center Crosshair Core */}
            <div className="w-24 h-24 rounded-full bg-slate-950 border-2 border-amber-400 flex flex-col items-center justify-center text-center p-2 shadow-2xl z-20">
              <Crosshair className="w-8 h-8 text-amber-400 animate-spin" style={{ animationDuration: '10s' }} />
              <span className="text-[10px] font-mono font-bold text-amber-400 mt-1 uppercase">EQUIPPED</span>
            </div>

            {/* Radial Weapon Slots */}
            {weapons.slice(0, 8).map((weapon, index) => {
              const total = Math.min(weapons.length, 8);
              const angle = (index * (360 / total) - 90) * (Math.PI / 180);
              const radius = 135; // Radius distance in px
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const isHovered = hoveredWeapon?.id === weapon.id;
              const isSelected = selectedWeapon?.id === weapon.id;

              return (
                <button
                  key={weapon.id}
                  onMouseEnter={() => {
                    soundEngine.playClick();
                    setHoveredWeapon(weapon);
                  }}
                  onClick={() => {
                    soundEngine.playGunshot();
                    onSelectWeapon(weapon);
                    onClose();
                  }}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className={`absolute w-16 h-16 md:w-20 md:h-20 rounded-2xl border-2 flex flex-col items-center justify-center p-1 transition-all duration-200 cursor-pointer shadow-xl ${
                    isHovered
                      ? 'bg-amber-400 border-white text-slate-950 scale-125 z-30 shadow-[0_0_20px_rgba(245,158,11,1)]'
                      : isSelected
                      ? 'bg-rose-600/90 border-amber-400 text-white scale-110 z-20'
                      : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Zap className={`w-5 h-5 md:w-6 md:h-6 ${isHovered ? 'text-slate-950' : 'text-amber-400'}`} />
                  <span className={`text-[9px] font-mono font-black mt-1 truncate max-w-full text-center ${isHovered ? 'text-slate-950' : 'text-slate-200'}`}>
                    {weapon.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Weapon Specs Card (5 cols) */}
        {current && (
          <div className="lg:col-span-5 bg-slate-900/90 border-2 border-amber-400/60 p-6 rounded-3xl shadow-2xl space-y-5 text-white">
            <div>
              <div className="flex items-center justify-between">
                <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded uppercase font-mono">
                  {current.weaponType} • {current.category}
                </span>
                <span className="text-emerald-400 font-mono font-bold text-sm">
                  MASTERY {current.level}%
                </span>
              </div>
              <h3 className="text-2xl font-black italic mt-2 text-amber-300">
                {current.name}
              </h3>
              <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Weapon Stats Sliders */}
            <div className="space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>DAMAGE / POWER</span>
                  <span className="text-amber-400 font-bold">{current.damage}/100</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: `${current.damage}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>FIRE RATE / VELOCITY</span>
                  <span className="text-amber-400 font-bold">{current.fireRate}/100</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${current.fireRate}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>RANGE / SCALABILITY</span>
                  <span className="text-amber-400 font-bold">{current.range}/100</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${current.range}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>ACCURACY / TYPE SAFETY</span>
                  <span className="text-amber-400 font-bold">{current.accuracy}/100</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${current.accuracy}%` }} />
                </div>
              </div>
            </div>

            {/* Skill Highlights */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">KEY CAPABILITIES</span>
              <div className="grid grid-cols-2 gap-2">
                {current.highlights.map((item, idx) => (
                  <div key={idx} className="bg-slate-950/80 border border-slate-800 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-slate-200 flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                soundEngine.playGunshot();
                onSelectWeapon(current);
                onClose();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 hover:from-amber-300 hover:to-rose-400 text-slate-950 font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>EQUIP {current.name.toUpperCase()}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
