import React, { useState } from 'react';
import { Award, Mail, Send, CheckCircle2, ShieldAlert, PhoneCall, Linkedin, Github, Globe, DollarSign } from 'lucide-react';
import { PreethamProfile } from '../../types';
import { soundEngine } from '../../utils/audioSynth';

interface Props {
  profile: PreethamProfile;
  onOpenPhone: () => void;
}

export const ContactView: React.FC<Props> = ({ profile, onOpenPhone }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('$50,000+');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    soundEngine.playCashRegister();
    setDispatched(true);
    setTimeout(() => {
      setDispatched(false);
      setMessage('');
      setName('');
      setEmail('');
    }, 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn text-white font-sans">
      <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-black">
            <Award className="w-4 h-4 text-[#f7ea00]" />
            <span>CONTRACT DISPATCH & BOUNTY BOARD</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase text-[#f7ea00] font-impact">
            HIRE PREETHAM FOR YOUR NEXT HEIST
          </h2>
          <p className="text-neutral-300 text-xs md:text-sm mt-1 font-medium">
            Dispatch a direct contract or mission briefing to initiate full stack development.
          </p>
        </div>

        <button
          onClick={() => { soundEngine.playClick(); onOpenPhone(); }}
          className="px-6 py-3.5 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black uppercase italic text-xs tracking-widest transition-all cursor-pointer shadow-[0_0_15px_rgba(247,234,0,0.4)] flex items-center gap-2"
        >
          <PhoneCall className="w-4 h-4" />
          <span>OPEN iFRUIT PHONE (P)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Message Form (7 Cols) */}
        <div className="lg:col-span-7 bg-neutral-900/90 border-2 border-neutral-800 p-6 md:p-8 shadow-xl space-y-6">
          <h3 className="text-2xl font-black italic uppercase text-[#f7ea00] border-b border-neutral-800 pb-3 font-impact">
            DISPATCH MISSION BRIEFING
          </h3>

          {dispatched ? (
            <div className="text-center py-12 space-y-3 bg-neutral-950 p-8 border-2 border-[#f7ea00]">
              <CheckCircle2 className="w-16 h-16 mx-auto text-[#f7ea00] animate-bounce" />
              <h4 className="text-2xl font-black italic text-[#f7ea00] uppercase font-impact">MISSION CONTRACT DISPATCHED!</h4>
              <p className="text-neutral-300 text-sm font-mono">
                Preetham Kumar has received your project briefing and will contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-neutral-400 block mb-1 font-bold">CLIENT / SYNDICATE NAME</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Fleeca Bank Corp"
                    className="w-full bg-neutral-950 border border-neutral-800 p-3 text-white outline-none focus:border-[#f7ea00] font-bold"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1 font-bold">CONTACT EMAIL</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full bg-neutral-950 border border-neutral-800 p-3 text-white outline-none focus:border-[#f7ea00] font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 font-bold">BOUNTY BUDGET RANGE</label>
                <select
                  value={budget}
                  onChange={e => setBudget(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 p-3 text-[#f7ea00] outline-none focus:border-[#f7ea00] font-bold"
                >
                  <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                  <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                  <option value="$50,000+">$50,000+ Enterprise Heist</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1 font-bold">PROJECT DETAILS & OBJECTIVES</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Outline the scope, architecture requirements, or timeline..."
                  className="w-full bg-neutral-950 border border-neutral-800 p-3 text-white outline-none focus:border-[#f7ea00] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black uppercase italic text-sm tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(247,234,0,0.4)]"
              >
                <Send className="w-4 h-4" />
                <span>SEND CONTRACT DISPATCH</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Direct Channels & Socials (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-black italic uppercase text-[#f7ea00] border-b border-neutral-800 pb-2 font-impact">
              DIRECT CHANNELS
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <a
                href={`tel:${profile.socialLinks.phone || '8074039991'}`}
                className="p-3 bg-neutral-950 border border-neutral-800 hover:border-[#f7ea00] flex items-center justify-between transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <PhoneCall className="w-5 h-5 text-[#f7ea00]" />
                  <div>
                    <p className="font-black text-white">Direct Phone</p>
                    <p className="text-[11px] text-neutral-300 font-bold">📞 {profile.socialLinks.phone || '8074039991'}</p>
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${profile.socialLinks.email}`}
                className="p-3 bg-neutral-950 border border-neutral-800 hover:border-[#f7ea00] flex items-center justify-between transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#f7ea00]" />
                  <div>
                    <p className="font-black text-white">Direct Email</p>
                    <p className="text-[11px] text-neutral-300 font-bold">{profile.socialLinks.email}</p>
                  </div>
                </div>
              </a>

              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-950 border border-neutral-800 hover:border-[#f7ea00] flex items-center justify-between transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#f7ea00]" />
                  <div>
                    <p className="font-black text-white">LinkedIn Network</p>
                    <p className="text-[11px] text-neutral-400">Professional Profile</p>
                  </div>
                </div>
              </a>

              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-neutral-950 border border-neutral-800 hover:border-[#f7ea00] flex items-center justify-between transition-colors block"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-[#f7ea00]" />
                  <div>
                    <p className="font-black text-white">GitHub Repository Vaults</p>
                    <p className="text-[11px] text-neutral-400">Open Source Code</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
