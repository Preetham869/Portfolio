import React from 'react';
import { 
  ShieldAlert, 
  Award, 
  Sparkles, 
  Zap, 
  Crosshair, 
  FolderKanban, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  Code2, 
  Server, 
  Cpu, 
  DollarSign, 
  Terminal,
  CheckCircle2
} from 'lucide-react';
import { PreethamProfile, WeaponSkill } from '../../types';
import { soundEngine } from '../../utils/audioSynth';

interface Props {
  profile: PreethamProfile;
  equippedWeapon: WeaponSkill;
  onNavigateToTab: (tab: string) => void;
  onOpenWeaponWheel: () => void;
  onOpenPhone: () => void;
}

export const HeroView: React.FC<Props> = ({
  profile,
  equippedWeapon,
  onNavigateToTab,
  onOpenWeaponWheel,
  onOpenPhone
}) => {
  return (
    <div className="space-y-8 animate-fadeIn font-sans">
      {/* Top Poster Hero Section */}
      <div className="relative bg-[#111111] border-4 border-[#f7ea00] p-6 md:p-10 shadow-[0_0_30px_rgba(247,234,0,0.15)] overflow-hidden">
        {/* Background Radial Dot Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#f7ea00 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Character Dossier & Wanted Stamp */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#f7ea00] text-black font-black text-xs px-4 py-1.5 uppercase tracking-widest italic shadow-md">
              <Sparkles className="w-4 h-4 text-black" />
              <span>AI & ML DESIGNER • LEVEL 99</span>
            </div>

            <div>
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black italic uppercase leading-none"
                style={{ 
                  fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
                  color: '#f7ea00',
                  WebkitTextStroke: '2px #000',
                  paintOrder: 'stroke fill',
                  textShadow: '3px 3px 0px #000, 0 0 30px rgba(247,234,0,0.4)',
                  letterSpacing: '0.04em',
                  lineHeight: '1.1'
                }}
              >
                {profile.name.toUpperCase()}
              </h1>
              <p 
                className="text-base sm:text-lg md:text-xl font-black uppercase italic tracking-wide mt-3"
                style={{
                  color: '#f7ea00',
                  textShadow: '2px 2px 0px #000, 0 0 15px rgba(247,234,0,0.3)',
                  letterSpacing: '0.05em'
                }}
              >
                "{profile.alias}" • {profile.title}
              </p>
            </div>

            <p className="text-[#c8c8c8] text-sm md:text-base leading-relaxed border-l-4 border-[#f7ea00] pl-4 py-2 italic font-medium bg-black/60">
              "{profile.tagline}"
            </p>

            <div className="p-4 bg-[#0d0d0d] border-2 border-[#333] text-xs font-mono space-y-2.5 shadow-lg">
              <div className="flex justify-between items-center border-b border-[#222] pb-2">
                <span className="text-[#888] uppercase font-bold">EDUCATION & CGPA</span>
                <span className="font-black text-[#f7ea00]">B.Tech CSE (AI & ML) • 8.74 CGPA</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#222] pb-2">
                <span className="text-[#888] uppercase font-bold">INSTITUTION</span>
                <span className="font-black text-[#e0e0e0]">Karunya Institute of Tech & Sci</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#222] pb-2">
                <span className="text-[#888] uppercase font-bold">LOCATION & CONTACT</span>
                <span className="font-black text-[#f7ea00]">Hyderabad, India • 📞 8074039991</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#222] pb-2">
                <span className="text-[#888] uppercase font-bold">VERIFIED CERTIFICATIONS</span>
                <span className="font-black text-[#4ade80]">9 Industry Medals (GCP & OCI AI)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#888] uppercase font-bold">EQUIPPED WEAPON</span>
                <span className="font-black text-[#f7ea00] uppercase">{equippedWeapon.name}</span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => { soundEngine.playGunshot(); onNavigateToTab('missions'); }}
                className="px-6 py-4 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black uppercase italic text-sm tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(247,234,0,0.4)]"
              >
                <FolderKanban className="w-5 h-5" />
                <span>EXPLORE AI PROJECTS & HEISTS</span>
              </button>

              <button
                onClick={() => { soundEngine.playClick(); onNavigateToTab('certifications'); }}
                className="px-6 py-4 bg-[#22c55e] hover:bg-[#16a34a] text-black font-black uppercase italic text-sm tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <Award className="w-5 h-5" />
                <span>INSPECT CERTIFICATIONS VAULT</span>
              </button>

              <button
                onClick={() => { soundEngine.playClick(); onOpenWeaponWheel(); }}
                className="px-6 py-4 bg-[#111] border-2 border-[#f7ea00] hover:bg-[#1a1a1a] text-[#f7ea00] font-black uppercase italic text-sm tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <Crosshair className="w-5 h-5" />
                <span>WEAPON WHEEL (TAB)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Character Poster Frame & Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-[#111] border-4 border-[#f7ea00] p-6 shadow-2xl relative overflow-hidden group">
              {/* Wanted Poster Header */}
              <div className="text-center border-b-4 border-[#f7ea00] pb-3 mb-4">
                <p className="font-black text-[#f7ea00] text-xs tracking-widest uppercase font-mono">PORTFOLIO OPERATIVE</p>
                <h3 
                  className="text-4xl font-black italic uppercase mt-1 font-impact"
                  style={{ 
                    color: '#f7ea00',
                    WebkitTextStroke: '1.5px #000',
                    paintOrder: 'stroke fill',
                    textShadow: '2px 2px 0px #000',
                    letterSpacing: '0.04em'
                  }}
                >
                  PREETHAM
                </h3>
                <p className="text-[11px] font-mono text-[#bbb] uppercase mt-0.5 font-bold">AI & ML DESIGNER • B.TECH CSE</p>
              </div>

              {/* Character Photo Frame */}
              <div className="relative w-full aspect-square bg-[#0a0a0a] border-4 border-[#f7ea00] flex flex-col items-center justify-center shadow-2xl overflow-hidden rounded-lg">
                <img 
                  src={profile.photoUrl || '/preetham-photo.jpeg'} 
                  alt={profile.name} 
                  className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback if image fails to load
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/90 to-transparent p-3 text-center">
                  <h4 
                    className="font-black text-2xl uppercase italic drop-shadow font-impact"
                    style={{ 
                      color: '#f7ea00',
                      WebkitTextStroke: '1px #000',
                      paintOrder: 'stroke fill',
                      textShadow: '2px 2px 0px #000'
                    }}
                  >
                    {profile.name}
                  </h4>
                  <p className="text-[11px] font-mono text-[#f7ea00] uppercase font-black mt-0.5">📞 8074039991</p>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="mt-4 space-y-2.5 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-[#ccc] mb-1 font-bold">
                    <span>CODING & AI LOGIC</span>
                    <span className="text-[#f7ea00]">{profile.stats.codingSpeed}%</span>
                  </div>
                  <div className="h-3 w-full bg-[#1a1a1a] border border-[#333]">
                    <div className="h-full bg-[#f7ea00] shadow-[0_0_10px_rgba(247,234,0,0.5)]" style={{ width: `${profile.stats.codingSpeed}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#ccc] mb-1 font-bold">
                    <span>SYSTEM DESIGN</span>
                    <span className="text-[#4ade80]">{profile.stats.systemDesign}%</span>
                  </div>
                  <div className="h-3 w-full bg-[#1a1a1a] border border-[#333]">
                    <div className="h-full bg-[#4ade80]" style={{ width: `${profile.stats.systemDesign}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[#ccc] mb-1 font-bold">
                    <span>PROBLEM SOLVING</span>
                    <span className="text-[#38bdf8]">{profile.stats.problemSolving}%</span>
                  </div>
                  <div className="h-3 w-full bg-[#1a1a1a] border border-[#333]">
                    <div className="h-full bg-[#38bdf8]" style={{ width: `${profile.stats.problemSolving}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Specialties Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#141414] border-2 border-[#282828] p-6 space-y-3 hover:border-[#f7ea00] transition-all group">
          <div className="w-12 h-12 bg-[#f7ea00] text-black flex items-center justify-center font-black">
            <Cpu className="w-6 h-6" />
          </div>
          <h3 
            className="font-black italic text-xl uppercase"
            style={{
              color: '#f7ea00',
              fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              textShadow: '1px 1px 0px #000',
              letterSpacing: '0.03em'
            }}
          >
            AI & Machine Learning
          </h3>
          <p className="text-[#aaa] text-xs leading-relaxed font-medium">
            Specializing in AI decision matrices, neural roadmaps, LLM applications, and career navigation platforms (WhatNxt & AgroCast).
          </p>
        </div>

        <div className="bg-[#141414] border-2 border-[#282828] p-6 space-y-3 hover:border-[#f7ea00] transition-all group">
          <div className="w-12 h-12 bg-[#f7ea00] text-black flex items-center justify-center font-black">
            <Code2 className="w-6 h-6" />
          </div>
          <h3 
            className="font-black italic text-xl uppercase"
            style={{
              color: '#f7ea00',
              fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              textShadow: '1px 1px 0px #000',
              letterSpacing: '0.03em'
            }}
          >
            Full-Stack Web Dev
          </h3>
          <p className="text-[#aaa] text-xs leading-relaxed font-medium">
            Designing modern responsive web platforms with React, TypeScript, HTML5/CSS3, Python, and dynamic UI engines.
          </p>
        </div>

        <div className="bg-[#141414] border-2 border-[#282828] p-6 space-y-3 hover:border-[#f7ea00] transition-all group">
          <div className="w-12 h-12 bg-[#f7ea00] text-black flex items-center justify-center font-black">
            <Server className="w-6 h-6" />
          </div>
          <h3 
            className="font-black italic text-xl uppercase"
            style={{
              color: '#f7ea00',
              fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              textShadow: '1px 1px 0px #000',
              letterSpacing: '0.03em'
            }}
          >
            Google Cloud & OCI AI
          </h3>
          <p className="text-[#aaa] text-xs leading-relaxed font-medium">
            Google Cloud Certified Cloud Digital Leader & Oracle OCI AI Foundations Associate deploying cloud microservices.
          </p>
        </div>

        <div className="bg-[#141414] border-2 border-[#282828] p-6 space-y-3 hover:border-[#f7ea00] transition-all group">
          <div className="w-12 h-12 bg-[#f7ea00] text-black flex items-center justify-center font-black">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 
            className="font-black italic text-xl uppercase"
            style={{
              color: '#f7ea00',
              fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
              textShadow: '1px 1px 0px #000',
              letterSpacing: '0.03em'
            }}
          >
            Cyber Security Intern
          </h3>
          <p className="text-[#aaa] text-xs leading-relaxed font-medium">
            Completed 1-month hands-on corporate internship at Codec Technologies, gaining foundational security & auditing exposure.
          </p>
        </div>
      </div>
    </div>
  );
};
