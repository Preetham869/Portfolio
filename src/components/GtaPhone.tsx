import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  Mail, 
  Send, 
  Terminal, 
  BarChart2, 
  Camera, 
  Globe, 
  Linkedin, 
  Github, 
  Twitter, 
  CheckCircle, 
  Sparkles, 
  PhoneCall, 
  DollarSign, 
  ShieldAlert, 
  Radio, 
  User,
  Heart
} from 'lucide-react';
import { PreethamProfile, CheatCode } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  profile: PreethamProfile;
  cheats: CheatCode[];
  onActivateCheat: (code: string) => void;
}

export const GtaPhone: React.FC<Props> = ({
  isOpen,
  onClose,
  profile,
  cheats,
  onActivateCheat
}) => {
  const [activeApp, setActiveApp] = useState<'home' | 'contacts' | 'messages' | 'cheats' | 'stats' | 'camera' | 'social'>('home');
  const [msgName, setMsgName] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [msgSent, setMsgSent] = useState(false);
  const [photoSticker, setPhotoSticker] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgBody.trim()) return;
    soundEngine.playCashRegister();
    setMsgSent(true);
    setTimeout(() => {
      setMsgSent(false);
      setMsgBody('');
      setActiveApp('home');
    }, 2500);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 select-none animate-slideUp">
      {/* iFruit Smartphone Case */}
      <div className="w-80 md:w-88 h-[540px] bg-slate-900 border-4 border-slate-700 rounded-[40px] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between relative overflow-hidden font-sans">
        {/* Top Speaker & Camera Notch */}
        <div className="w-28 h-4 bg-slate-950 rounded-b-xl mx-auto flex items-center justify-center gap-2 mb-1 z-30">
          <div className="w-2 h-2 rounded-full bg-slate-800" />
          <div className="w-8 h-1 rounded-full bg-slate-800" />
        </div>

        {/* Status Bar */}
        <div className="px-3 py-1 flex justify-between items-center text-[10px] font-mono text-neutral-400 z-20 bg-neutral-950/80 backdrop-blur-md rounded-t-2xl">
          <span>CyberComm 5G</span>
          <span>11:24 PM</span>
          <span>100% 🔋</span>
        </div>

        {/* Screen Content Area */}
        <div className="flex-1 bg-slate-950 rounded-2xl p-3 overflow-y-auto overflow-x-hidden relative text-white border border-slate-800 scrollbar-none my-1">
          {/* HOME SCREEN */}
          {activeApp === 'home' && (
            <div className="space-y-5 py-2">
              <div className="text-center space-y-1">
                <div className="w-16 h-16 mx-auto rounded-full bg-slate-900 border-2 border-[#f7ea00] overflow-hidden shadow-lg">
                  <img 
                    src={profile.photoUrl || '/preetham-photo.jpeg'} 
                    alt={profile.name} 
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <h3 className="font-extrabold text-base text-amber-400">{profile.name}</h3>
                <p className="text-[10px] font-mono text-slate-300 uppercase tracking-wider font-bold">{profile.title}</p>
                <p className="text-[10px] font-mono text-[#f7ea00] font-bold">📞 8074039991</p>
              </div>

              {/* App Icons Grid */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('contacts'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Contacts</span>
                </button>

                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('messages'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-emerald-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Message</span>
                </button>

                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('cheats'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-purple-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Cheats</span>
                </button>

                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('stats'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-cyan-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Stats</span>
                </button>

                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('camera'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-rose-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <Camera className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Camera</span>
                </button>

                <button
                  onClick={() => { soundEngine.playClick(); setActiveApp('social'); }}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-blue-400 rounded-2xl flex flex-col items-center gap-1.5 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md group-hover:scale-110">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-bold">Invader</span>
                </button>
              </div>
            </div>
          )}

          {/* CONTACTS APP */}
          {activeApp === 'contacts' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-amber-400 flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> Contacts Directory
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              <div className="space-y-2 text-xs">
                <a
                  href={`tel:${profile.socialLinks.phone || '8074039991'}`}
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-emerald-400 rounded-xl flex items-center justify-between transition-colors block"
                >
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="font-bold text-white">Call Preetham</p>
                      <p className="text-[10px] text-slate-300 font-bold">📞 {profile.socialLinks.phone || '8074039991'}</p>
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${profile.socialLinks.email}`}
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-amber-400 rounded-xl flex items-center justify-between transition-colors block"
                >
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-amber-400" />
                    <div>
                      <p className="font-bold text-white">Email Preetham</p>
                      <p className="text-[10px] text-slate-400">{profile.socialLinks.email}</p>
                    </div>
                  </div>
                </a>

                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-blue-400 rounded-xl flex items-center justify-between transition-colors block"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-blue-400" />
                    <div>
                      <p className="font-bold text-white">LinkedIn Syndicate</p>
                      <p className="text-[10px] text-slate-400">Professional Network</p>
                    </div>
                  </div>
                </a>

                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-900 border border-slate-800 hover:border-emerald-400 rounded-xl flex items-center justify-between transition-colors block"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="font-bold text-white">GitHub Repositories</p>
                      <p className="text-[10px] text-slate-400">Code Vaults</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          )}

          {/* MESSAGES APP */}
          {activeApp === 'messages' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-emerald-400 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> Dispatch Contract
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              {msgSent ? (
                <div className="text-center py-8 space-y-2">
                  <CheckCircle className="w-12 h-12 mx-auto text-emerald-400 animate-bounce" />
                  <p className="font-extrabold text-sm text-emerald-400 uppercase">MESSAGE DISPATCHED!</p>
                  <p className="text-xs text-slate-300">Preetham received your message & briefing.</p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-2 text-xs">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Your Name / Syndicate</label>
                    <input
                      type="text"
                      required
                      value={msgName}
                      onChange={e => setMsgName(e.target.value)}
                      placeholder="e.g. Maze Bank Corp"
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white font-mono focus:border-emerald-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Contact Email</label>
                    <input
                      type="email"
                      required
                      value={msgEmail}
                      onChange={e => setMsgEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white font-mono focus:border-emerald-400 outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Mission Briefing / Message</label>
                    <textarea
                      rows={3}
                      required
                      value={msgBody}
                      onChange={e => setMsgBody(e.target.value)}
                      placeholder="We have a high-payout full stack project..."
                      className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-white font-mono focus:border-emerald-400 outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* CHEATS APP */}
          {activeApp === 'cheats' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-purple-400 flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5" /> Dev Cheats
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              <div className="space-y-1.5 overflow-y-auto max-h-80">
                {cheats.map(cheat => (
                  <button
                    key={cheat.code}
                    onClick={() => {
                      onActivateCheat(cheat.code);
                      setActiveApp('home');
                    }}
                    className="w-full p-2 bg-slate-900 border border-slate-800 hover:border-purple-400 rounded-xl flex items-center justify-between text-left transition-colors cursor-pointer group"
                  >
                    <div>
                      <p className="font-black text-amber-400 font-mono text-xs group-hover:text-purple-300">{cheat.code}</p>
                      <p className="text-[10px] text-slate-400">{cheat.name}</p>
                    </div>
                    <span className="text-[9px] bg-purple-900/60 text-purple-300 px-2 py-0.5 rounded font-mono font-bold">
                      ACTIVATE
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STATS APP */}
          {activeApp === 'stats' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-cyan-400 flex items-center gap-1">
                  <BarChart2 className="w-3.5 h-3.5" /> Preetham Stats
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">CODING SPEED</span>
                  <span className="text-emerald-400 font-bold">{profile.stats.codingSpeed}%</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">SYSTEM DESIGN</span>
                  <span className="text-amber-400 font-bold">{profile.stats.systemDesign}%</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">PROBLEM SOLVING</span>
                  <span className="text-cyan-400 font-bold">{profile.stats.problemSolving}%</span>
                </div>
                <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                  <span className="text-slate-400">UI/UX CRAFT</span>
                  <span className="text-rose-400 font-bold">{profile.stats.uiUxCraft}%</span>
                </div>
              </div>
            </div>
          )}

          {/* CAMERA APP */}
          {activeApp === 'camera' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-rose-400 flex items-center gap-1">
                  <Camera className="w-3.5 h-3.5" /> Cyber SnapCam
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              <div className="relative w-full h-44 bg-slate-900 border-2 border-dashed border-rose-500/40 rounded-xl flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                {photoSticker ? (
                  <div className="absolute inset-0 bg-slate-950 flex items-center justify-center p-4 border-4 border-[#f7ea00]">
                    <h3 className="text-2xl font-black italic tracking-widest text-[#f7ea00] animate-pulse uppercase">
                      {photoSticker}
                    </h3>
                  </div>
                ) : (
                  <>
                    <Camera className="w-8 h-8 text-rose-400 mb-2" />
                    <p className="text-xs text-slate-300 font-bold">SNAPCAM SNAPSHOT MODE</p>
                    <p className="text-[10px] text-slate-500 mt-1">Tap a sticker badge below to apply!</p>
                  </>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => { soundEngine.playClick(); setPhotoSticker('MISSION PASSED!'); }}
                  className="py-1.5 bg-[#f7ea00] text-black font-black text-[10px] rounded uppercase"
                >
                  PASSED
                </button>
                <button
                  onClick={() => { soundEngine.playClick(); setPhotoSticker('RESPECT +'); }}
                  className="py-1.5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded uppercase"
                >
                  RESPECT +
                </button>
                <button
                  onClick={() => { soundEngine.playClick(); setPhotoSticker('COMPLETED'); }}
                  className="py-1.5 bg-cyan-400 text-black font-black text-[10px] rounded uppercase"
                >
                  DONE
                </button>
              </div>
            </div>
          )}

          {/* SOCIAL LIFEINVADER */}
          {activeApp === 'social' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-extrabold text-xs uppercase text-blue-400 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> Cyber Feed
                </h4>
                <button onClick={() => setActiveApp('home')} className="text-[10px] text-slate-400 hover:text-white">Back</button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#f7ea00]">@PreethamArchitect</span>
                    <span className="text-[9px] text-slate-500">2h ago</span>
                  </div>
                  <p className="text-slate-300 leading-tight text-[11px]">
                    Just shipped another full stack AI app with sub-second latency! 🚀
                  </p>
                </div>

                <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#f7ea00]">@PreethamArchitect</span>
                    <span className="text-[9px] text-slate-500">1d ago</span>
                  </div>
                  <p className="text-slate-300 leading-tight text-[11px]">
                    Clean architecture + React 19 + TypeScript = pure engineering joy.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Home Button Bar */}
        <div className="pt-2 flex justify-between items-center">
          <button
            onClick={() => { soundEngine.playClick(); setActiveApp('home'); }}
            className="w-10 h-10 rounded-full bg-slate-800 border border-slate-600 mx-auto flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
          >
            <div className="w-4 h-4 rounded-full border-2 border-current" />
          </button>

          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-slate-400 hover:text-white p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
