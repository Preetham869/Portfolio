import React, { useState } from 'react';
import { FolderKanban, Star, DollarSign, CheckCircle, Play, ExternalLink, ShieldAlert, Sparkles, X } from 'lucide-react';
import { ProjectMission } from '../../types';
import { soundEngine } from '../../utils/audioSynth';

interface Props {
  missions: ProjectMission[];
  onCollectPayout: (amount: number) => void;
}

export const MissionsView: React.FC<Props> = ({ missions, onCollectPayout }) => {
  const [selectedMission, setSelectedMission] = useState<ProjectMission | null>(null);
  const [collectedMissions, setCollectedMissions] = useState<Record<string, boolean>>({});

  const handleCollect = (mission: ProjectMission) => {
    soundEngine.playCashRegister();
    onCollectPayout(mission.payout);
    setCollectedMissions(prev => ({ ...prev, [mission.id]: true }));
  };

  return (
    <div className="space-y-8 animate-fadeIn text-white font-sans">
      {/* Top Banner Header */}
      <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-black">
            <FolderKanban className="w-4 h-4 text-[#f7ea00]" />
            <span>UNION DEPOSITARY HEIST BOARD</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black italic uppercase text-[#f7ea00] font-impact">
            MISSIONS & PROJECT HEISTS
          </h2>
          <p className="text-neutral-300 text-xs md:text-sm mt-1 font-medium">
            Browse completed client contracts and high-value system heists executed by Preetham.
          </p>
        </div>

        <div className="bg-neutral-900 border-2 border-[#f7ea00] p-4 flex items-center gap-3 shadow-[0_0_10px_rgba(247,234,0,0.2)]">
          <DollarSign className="w-8 h-8 text-[#f7ea00]" />
          <div>
            <p className="text-[10px] font-mono text-neutral-400 uppercase font-black">TOTAL HEIST VALUE</p>
            <p className="text-xl font-black font-mono text-[#f7ea00]">
              ${missions.reduce((acc, m) => acc + m.payout, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {missions.map(mission => (
          <div
            key={mission.id}
            className="bg-neutral-900/90 border-2 border-neutral-800 hover:border-[#f7ea00] p-6 transition-all space-y-4 shadow-xl flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono text-[#f7ea00] font-black uppercase tracking-widest block">
                    {mission.codename}
                  </span>
                  <h3 className="text-2xl font-black italic text-white group-hover:text-[#f7ea00] transition-colors font-impact">
                    {mission.title}
                  </h3>
                </div>

                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < mission.difficulty ? 'text-[#f7ea00] fill-[#f7ea00]' : 'text-neutral-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-neutral-300 text-xs leading-relaxed">
                {mission.summary}
              </p>

              {/* Objectives */}
              <div className="space-y-1 bg-neutral-950 p-3 border border-neutral-800">
                <span className="text-[10px] font-mono font-black text-neutral-400 uppercase tracking-wider block">MISSION OBJECTIVES</span>
                {mission.objectives.map((obj, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono text-neutral-300">
                    <CheckCircle className="w-3.5 h-3.5 text-[#f7ea00] shrink-0" />
                    <span className="truncate">{obj}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {mission.techStack.map((tech, idx) => (
                  <span key={idx} className="bg-neutral-800 border border-neutral-700 text-neutral-200 text-[10px] font-mono font-bold px-2.5 py-0.5">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Payout & Briefing Button */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase">HEIST PAYOUT</p>
                <p className="text-lg font-black font-mono text-emerald-400">
                  ${mission.payout.toLocaleString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!collectedMissions[mission.id] ? (
                  <button
                    onClick={() => handleCollect(mission)}
                    className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase rounded-xl transition-all cursor-pointer shadow-md"
                  >
                    Collect Payout
                  </button>
                ) : (
                  <span className="text-xs font-mono font-bold text-emerald-400">PAYOUT COLLECTED!</span>
                )}

                <button
                  onClick={() => { soundEngine.playClick(); setSelectedMission(mission); }}
                  className="px-4 py-2 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black text-xs uppercase italic tracking-wider transition-all cursor-pointer shadow-md flex items-center gap-1"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Briefing</span>
                </button>

                {mission.repoUrl && mission.repoUrl !== '#' && (
                  <a
                    href={mission.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 bg-black border border-[#f7ea00] hover:bg-neutral-800 text-[#f7ea00] font-black text-xs uppercase italic tracking-wider transition-all flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mission Briefing Live Modal */}
      {selectedMission && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 select-none animate-fadeIn">
          <div className="w-full max-w-2xl bg-slate-900 border-2 border-amber-400 rounded-3xl p-6 shadow-2xl space-y-5 text-white">
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-amber-400 font-bold uppercase">{selectedMission.codename}</span>
                <h3 className="text-2xl font-black italic text-white mt-1">{selectedMission.title}</h3>
              </div>
              <button
                onClick={() => setSelectedMission(null)}
                className="p-2 bg-slate-800 hover:bg-rose-600 rounded-xl text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">CLIENT</span>
                <span className="text-amber-400 font-bold">{selectedMission.client}</span>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
                <span className="text-slate-400">PAYOUT BOUNTY</span>
                <span className="text-emerald-400 font-bold">${selectedMission.payout.toLocaleString()}</span>
              </div>
              <p className="p-3 bg-slate-950 rounded-xl border border-slate-800 leading-relaxed">
                {selectedMission.summary}
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {selectedMission.repoUrl && selectedMission.repoUrl !== '#' && (
                <a
                  href={selectedMission.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black italic uppercase text-xs tracking-widest flex items-center gap-2 shadow-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>OPEN GITHUB REPOSITORY</span>
                </a>
              )}
              <button
                onClick={() => setSelectedMission(null)}
                className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs font-mono uppercase"
              >
                Close Briefing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
