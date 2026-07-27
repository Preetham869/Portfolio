import React, { useState } from 'react';
import { Crosshair, Zap, Shield, Check, Code2, Server, Database, Cpu, Terminal, Layers, Sparkles } from 'lucide-react';
import { WeaponSkill } from '../../types';
import { soundEngine } from '../../utils/audioSynth';

interface Props {
  weapons: WeaponSkill[];
  selectedWeapon: WeaponSkill;
  onSelectWeapon: (weapon: WeaponSkill) => void;
  onOpenWeaponWheel: () => void;
}

export const ArsenalView: React.FC<Props> = ({
  weapons,
  selectedWeapon,
  onSelectWeapon,
  onOpenWeaponWheel
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Front-Arm', 'Back-Arm', 'Heavy AI', 'Tactical DB', 'Deployment'];

  const filtered = filterCategory === 'ALL'
    ? weapons
    : weapons.filter(w => w.category === filterCategory);

  return (
    <div className="space-y-8 animate-fadeIn text-white font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 shadow-2xl">
        <div>
          <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-black">
            <Crosshair className="w-4 h-4 text-[#f7ea00]" />
            <span>AMMU-NATION TECH VAULT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase text-[#f7ea00] font-impact">
            TECH STACK ARSENAL
          </h2>
          <p className="text-neutral-300 text-xs md:text-sm mt-1 font-medium">
            Preetham's fully maxed weapon arsenal. Select any skill to inspect specs & code capabilities.
          </p>
        </div>

        <button
          onClick={() => { soundEngine.playClick(); onOpenWeaponWheel(); }}
          className="px-6 py-3.5 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black uppercase italic text-xs tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(247,234,0,0.4)] flex items-center gap-2"
        >
          <Crosshair className="w-4 h-4" />
          <span>RADIAL WEAPON WHEEL (TAB)</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none font-mono text-xs">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => { soundEngine.playClick(); setFilterCategory(cat); }}
            className={`px-4 py-2 font-black italic uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
              filterCategory === cat
                ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:text-[#f7ea00]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Weapon Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(weapon => {
          const isSelected = selectedWeapon.id === weapon.id;
          return (
            <div
              key={weapon.id}
              onClick={() => { soundEngine.playGunshot(); onSelectWeapon(weapon); }}
              className={`p-6 border-2 transition-all cursor-pointer space-y-4 shadow-xl relative overflow-hidden ${
                isSelected
                  ? 'bg-[#0a0a0a] border-[#f7ea00] shadow-[0_0_20px_rgba(247,234,0,0.3)] scale-[1.02]'
                  : 'bg-neutral-900/90 border-neutral-800 hover:border-[#f7ea00]/50 hover:bg-neutral-900'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="bg-[#f7ea00] text-black font-mono font-black text-[10px] px-2.5 py-1 uppercase italic border border-white">
                  {weapon.weaponType} • {weapon.category}
                </span>
                <span className="text-[#f7ea00] font-mono font-black text-xs">
                  {weapon.level}% MASTERY
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black italic uppercase text-[#f7ea00] font-impact">
                  {weapon.name}
                </h3>
                <p className="text-neutral-300 text-xs mt-1 leading-relaxed line-clamp-2">
                  {weapon.description}
                </p>
              </div>

              {/* Stats Bars */}
              <div className="space-y-2 font-mono text-[11px]">
                <div>
                  <div className="flex justify-between text-neutral-400 mb-0.5 font-bold">
                    <span>DAMAGE / POWER</span>
                    <span className="text-[#f7ea00] font-black">{weapon.damage}</span>
                  </div>
                  <div className="h-2 bg-neutral-950 border border-neutral-800">
                    <div className="h-full bg-[#f7ea00]" style={{ width: `${weapon.damage}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-neutral-400 mb-0.5 font-bold">
                    <span>ACCURACY / TYPE SAFETY</span>
                    <span className="text-white font-black">{weapon.accuracy}</span>
                  </div>
                  <div className="h-2 bg-neutral-950 border border-neutral-800">
                    <div className="h-full bg-white" style={{ width: `${weapon.accuracy}%` }} />
                  </div>
                </div>
              </div>

              {/* Skill Highlights */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {weapon.highlights.slice(0, 3).map((item, idx) => (
                  <span key={idx} className="bg-neutral-950 text-neutral-300 border border-neutral-800 text-[10px] font-mono font-bold px-2 py-0.5">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
