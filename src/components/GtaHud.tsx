import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Shield, 
  Heart, 
  Clock, 
  Sun, 
  Moon, 
  CloudRain, 
  DollarSign, 
  Crosshair, 
  Smartphone, 
  Radio, 
  Terminal, 
  Volume2, 
  VolumeX, 
  Edit3, 
  MapPin, 
  Briefcase, 
  Award, 
  FolderKanban, 
  User,
  Sparkles
} from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  wantedLevel: number;
  setWantedLevel: (val: number | ((prev: number) => number)) => void;
  cashBounty: number;
  health: number;
  armor: number;
  onOpenWeaponWheel: () => void;
  onOpenPhone: () => void;
  onToggleRadio: () => void;
  onOpenCheatConsole: () => void;
  onOpenCustomizer: () => void;
  onOpenPauseMap: () => void;
  isRadioPlaying: boolean;
  currentRadioName: string;
}

export const GtaHud: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  wantedLevel,
  setWantedLevel,
  cashBounty,
  health,
  armor,
  onOpenWeaponWheel,
  onOpenPhone,
  onToggleRadio,
  onOpenCheatConsole,
  onOpenCustomizer,
  onOpenPauseMap,
  isRadioPlaying,
  currentRadioName
}) => {
  const [timeStr, setTimeStr] = useState("11:24 PM");
  const [weatherMode, setWeatherMode] = useState<'sunny' | 'sunset' | 'night'>('sunset');
  const [isMuted, setIsMuted] = useState(false);
  const [isSirenActive, setIsSirenActive] = useState(false);

  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const formattedHours = hours % 12 || 12;
      setTimeStr(`${formattedHours}:${minutes} ${ampm}`);
    }, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  const handleStarClick = () => {
    soundEngine.playSiren();
    setIsSirenActive(true);
    setTimeout(() => setIsSirenActive(false), 2000);
    setWantedLevel(prev => (prev >= 5 ? 1 : prev + 1));
  };

  const handleAudioToggle = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundEngine.setMuted(nextMute);
    soundEngine.playClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b-4 border-[#f7ea00] select-none shadow-2xl">
      {/* Top Police Siren Flash Warning if Wanted >= 4 */}
      {isSirenActive && (
        <div className="bg-gradient-to-r from-red-600 via-[#f7ea00] to-red-600 h-1.5 animate-pulse" />
      )}

      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Left Branding & Active Mission Badge */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('hero')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-11 h-11 rounded-none bg-[#f7ea00] border-2 border-white overflow-hidden shadow-[0_0_15px_rgba(247,234,0,0.5)] group-hover:scale-105 transition-transform flex-shrink-0">
              <img 
                src="/preetham-photo.jpeg" 
                alt="PK" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <h1 
                className="font-impact text-xl md:text-2xl uppercase text-[#f7ea00]"
                style={{ 
                  WebkitTextStroke: '1px #000',
                  paintOrder: 'stroke fill',
                  textShadow: '2px 2px 0px #000, 0 0 10px rgba(247,234,0,0.3)',
                  letterSpacing: '0.04em'
                }}
              >
                PREETHAM KUMAR
              </h1>
              <p className="text-[10px] font-mono text-[#bbb] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#f7ea00] animate-ping inline-block" />
                <span>AI & ML DESIGNER • FULL STACK ARCHITECT</span>
              </p>
            </div>
          </button>

          {/* Quick Tab Waypoint Buttons */}
          <nav className="hidden lg:flex items-center gap-1 bg-neutral-900/90 p-1 rounded-none border border-neutral-800">
            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('hero'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'hero'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Dossier</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('arsenal'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'arsenal'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>Arsenal</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('missions'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'missions'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Missions</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('career'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'career'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Syndicate</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('certifications'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'certifications'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Medals</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setActiveTab('contact'); }}
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider flex items-center gap-1.5 transition-all ${
                activeTab === 'contact'
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_10px_rgba(247,234,0,0.4)]'
                  : 'text-neutral-300 hover:text-[#f7ea00] hover:bg-neutral-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bounty</span>
            </button>
          </nav>
        </div>

        {/* Right Stats HUD & Interactive Controls */}
        <div className="flex items-center gap-3 md:gap-5 flex-wrap">
          {/* Health & Armor Bars */}
          <div className="hidden sm:flex flex-col gap-1 w-32">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#f7ea00] font-bold">
              <span className="flex items-center gap-1"><Heart className="w-3 h-3 fill-[#f7ea00]" /> HEALTH</span>
              <span>{health}%</span>
            </div>
            <div className="h-2 w-full bg-neutral-900 border border-neutral-700 overflow-hidden">
              <div className="h-full bg-[#f7ea00] shadow-[0_0_8px_rgba(247,234,0,0.6)] transition-all duration-300" style={{ width: `${health}%` }} />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 font-bold">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3 fill-cyan-400" /> ARMOR</span>
              <span>{armor}%</span>
            </div>
            <div className="h-2 w-full bg-neutral-900 border border-neutral-700 overflow-hidden">
              <div className="h-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)] transition-all duration-300" style={{ width: `${armor}%` }} />
            </div>
          </div>

          {/* Cash Bounty Display */}
          <div className="bg-[#0a0a0a] border-2 border-[#f7ea00] px-3.5 py-1.5 flex items-center gap-1.5 shadow-[0_0_10px_rgba(247,234,0,0.2)]">
            <DollarSign className="w-4 h-4 text-[#f7ea00]" />
            <span className="font-mono font-black text-[#f7ea00] text-base md:text-lg tracking-wider">
              ${cashBounty.toLocaleString()}
            </span>
          </div>

          {/* Wanted Level Stars */}
          <button
            onClick={handleStarClick}
            title="Click to trigger Police Siren & change Wanted Level"
            className="flex items-center gap-0.5 bg-neutral-900 border border-[#f7ea00]/40 px-3 py-1.5 hover:border-[#f7ea00] transition-colors cursor-pointer"
          >
            {[1, 2, 3, 4, 5].map(starNum => (
              <Star
                key={starNum}
                className={`w-4 h-4 transition-all duration-300 ${
                  starNum <= wantedLevel
                    ? 'text-[#f7ea00] fill-[#f7ea00] animate-pulse drop-shadow-[0_0_8px_rgba(247,234,0,0.9)]'
                    : 'text-neutral-700'
                }`}
              />
            ))}
          </button>

          {/* Interactive Tools Group */}
          <div className="flex items-center gap-1 bg-neutral-900 p-1 border border-neutral-800">
            <button
              onClick={() => { soundEngine.playClick(); onOpenWeaponWheel(); }}
              title="Weapon Wheel Skills (TAB)"
              className="p-2 text-[#f7ea00] hover:bg-neutral-800 transition-colors flex items-center justify-center cursor-pointer relative"
            >
              <Crosshair className="w-4 h-4" />
              <span className="absolute -bottom-1 -right-1 bg-[#f7ea00] text-black font-black text-[9px] px-1">TAB</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onOpenPhone(); }}
              title="CyberComm Terminal (P)"
              className="p-2 text-emerald-400 hover:bg-neutral-800 transition-colors flex items-center justify-center cursor-pointer relative"
            >
              <Smartphone className="w-4 h-4" />
              <span className="absolute -bottom-1 -right-1 bg-emerald-400 text-black font-black text-[9px] px-1">P</span>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onToggleRadio(); }}
              title="Radio Player (R)"
              className={`p-2 rounded-lg transition-colors flex items-center justify-center cursor-pointer ${
                isRadioPlaying ? 'text-rose-400 bg-rose-500/20 animate-pulse' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Radio className="w-4 h-4" />
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onOpenCheatConsole(); }}
              title="Cheat Console (~)"
              className="p-2 rounded-lg text-purple-400 hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={handleAudioToggle}
              title={isMuted ? "Unmute Audio" : "Mute Audio"}
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 transition-colors flex items-center justify-center cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onOpenCustomizer(); }}
              title="Preetham's Portfolio Customizer (Admin)"
              className="px-2.5 py-1.5 rounded-none bg-[#f7ea00] text-black font-black text-xs uppercase flex items-center gap-1 hover:bg-[#e0d400] transition-all cursor-pointer shadow-md"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Edit Portfolio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="flex lg:hidden overflow-x-auto gap-1 p-2 bg-slate-900/90 border-t border-slate-800 scrollbar-none">
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('hero'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'hero' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Dossier
        </button>
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('arsenal'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'arsenal' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Arsenal
        </button>
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('missions'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'missions' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Heists
        </button>
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('career'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'career' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Syndicate
        </button>
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('certifications'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'certifications' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Medals
        </button>
        <button
          onClick={() => { soundEngine.playClick(); setActiveTab('contact'); }}
          className={`flex-1 min-w-[70px] py-1.5 text-[11px] font-bold uppercase rounded text-center ${
            activeTab === 'contact' ? 'bg-[#f7ea00] text-black font-black' : 'text-[#bbb]'
          }`}
        >
          Bounty
        </button>
      </div>
    </header>
  );
};
