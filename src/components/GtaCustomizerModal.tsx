import React, { useState } from 'react';
import { X, Edit3, Save, Plus, Trash2, Download, Upload, RotateCcw, Check, Sparkles, FolderKanban, Crosshair } from 'lucide-react';
import { PreethamProfile, WeaponSkill, ProjectMission, CareerExperience } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  profile: PreethamProfile;
  setProfile: React.Dispatch<React.SetStateAction<PreethamProfile>>;
  weapons: WeaponSkill[];
  setWeapons: React.Dispatch<React.SetStateAction<WeaponSkill[]>>;
  missions: ProjectMission[];
  setMissions: React.Dispatch<React.SetStateAction<ProjectMission[]>>;
  experiences: CareerExperience[];
  setExperiences: React.Dispatch<React.SetStateAction<CareerExperience[]>>;
  onResetDefaults: () => void;
}

export const GtaCustomizerModal: React.FC<Props> = ({
  isOpen,
  onClose,
  profile,
  setProfile,
  weapons,
  setWeapons,
  missions,
  setMissions,
  experiences,
  setExperiences,
  onResetDefaults
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'missions' | 'skills' | 'json'>('profile');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [jsonInput, setJsonInput] = useState('');

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playCashRegister();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddMission = () => {
    soundEngine.playClick();
    const newMission: ProjectMission = {
      id: `mission-${Date.now()}`,
      title: "New Syndicate Mission",
      codename: "OPERATION NEW HEIST",
      client: "New Client",
      category: "Full Stack",
      payout: 3000000,
      difficulty: 4,
      summary: "Description of the new project heist...",
      objectives: ["Build frontend", "Deploy backend", "Verify security"],
      techStack: ["TypeScript", "React", "Node.js"],
      imageSeed: "new_heist",
      status: "COMPLETED",
      featured: true
    };
    setMissions(prev => [newMission, ...prev]);
  };

  const handleDeleteMission = (id: string) => {
    soundEngine.playClick();
    setMissions(prev => prev.filter(m => m.id !== id));
  };

  const handleExportJson = () => {
    const data = { profile, weapons, missions, experiences };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Preetham_Kumar_Portfolio_Config.json`;
    a.click();
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.weapons) setWeapons(parsed.weapons);
      if (parsed.missions) setMissions(parsed.missions);
      if (parsed.experiences) setExperiences(parsed.experiences);
      soundEngine.playCashRegister();
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (err) {
      alert("Invalid JSON format. Please check the structure.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 text-white select-none animate-fadeIn font-sans">
      <div className="w-full max-w-4xl max-h-[90vh] bg-slate-900 border-2 border-amber-400/80 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Top Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-bold">
              <Edit3 className="w-4 h-4" />
              <span>PREETHAM'S ADMIN PORTFOLIO CUSTOMIZER</span>
            </div>
            <h2 className="text-2xl font-black italic tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
              EDIT PORTFOLIO DETAILS & MISSIONS
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-white transition-colors cursor-pointer border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 px-6 gap-2 pt-3">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 font-black text-xs uppercase rounded-t-xl transition-all cursor-pointer ${
              activeTab === 'profile' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Profile Dossier
          </button>
          <button
            onClick={() => setActiveTab('missions')}
            className={`px-4 py-2 font-black text-xs uppercase rounded-t-xl transition-all cursor-pointer ${
              activeTab === 'missions' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Heists & Projects ({missions.length})
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-4 py-2 font-black text-xs uppercase rounded-t-xl transition-all cursor-pointer ${
              activeTab === 'skills' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Weapon Skills ({weapons.length})
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-4 py-2 font-black text-xs uppercase rounded-t-xl transition-all cursor-pointer ${
              activeTab === 'json' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Export / Import JSON
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {savedSuccess && (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-xl font-mono text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>PORTFOLIO CHANGES SAVED SUCCESSFULLY TO LOCAL MEMORY!</span>
            </div>
          )}

          {/* EDIT PROFILE DOSSIER */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-400 block mb-1">OPERATIVE NAME</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={e => setProfile({ ...profile, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-amber-300 font-bold outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">PRIMARY TITLE</label>
                  <input
                    type="text"
                    value={profile.title}
                    onChange={e => setProfile({ ...profile, title: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">TAGLINE / WANTED STATEMENT</label>
                <input
                  type="text"
                  value={profile.tagline}
                  onChange={e => setProfile({ ...profile, tagline: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-white outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">BIOGRAPHY SUMMARY</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={e => setProfile({ ...profile, bio: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-xl text-white outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="text-slate-400 block mb-1">EMAIL CONTACT</label>
                  <input
                    type="text"
                    value={profile.socialLinks.email}
                    onChange={e => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, email: e.target.value } })}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded-xl text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">GITHUB LINK</label>
                  <input
                    type="text"
                    value={profile.socialLinks.github}
                    onChange={e => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, github: e.target.value } })}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded-xl text-white outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">LINKEDIN LINK</label>
                  <input
                    type="text"
                    value={profile.socialLinks.linkedin}
                    onChange={e => setProfile({ ...profile, socialLinks: { ...profile.socialLinks, linkedin: e.target.value } })}
                    className="w-full bg-slate-950 border border-slate-800 p-2 rounded-xl text-white outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={onResetDefaults}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Reset Defaults
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 font-black uppercase rounded-xl flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  <Save className="w-4 h-4" /> Save Profile
                </button>
              </div>
            </form>
          )}

          {/* EDIT MISSIONS & PROJECTS */}
          {activeTab === 'missions' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center">
                <h4 className="font-extrabold text-amber-400 uppercase">PROJECT HEISTS LIST</h4>
                <button
                  onClick={handleAddMission}
                  className="px-3 py-1.5 bg-amber-400 text-slate-950 font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Mission
                </button>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {missions.map((mission, idx) => (
                  <div key={mission.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <input
                        type="text"
                        value={mission.title}
                        onChange={e => {
                          const updated = [...missions];
                          updated[idx].title = e.target.value;
                          setMissions(updated);
                        }}
                        className="bg-slate-900 border border-slate-700 px-3 py-1 rounded text-amber-300 font-bold text-sm outline-none w-2/3"
                      />
                      <button
                        onClick={() => handleDeleteMission(mission.id)}
                        className="p-1.5 bg-rose-950 border border-rose-800 text-rose-400 hover:bg-rose-600 hover:text-white rounded transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      <div>
                        <label className="text-[10px] text-slate-400">CODENAME</label>
                        <input
                          type="text"
                          value={mission.codename}
                          onChange={e => {
                            const updated = [...missions];
                            updated[idx].codename = e.target.value;
                            setMissions(updated);
                          }}
                          className="w-full bg-slate-900 border border-slate-800 p-1.5 rounded text-white text-[11px]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-400">PAYOUT ($)</label>
                        <input
                          type="number"
                          value={mission.payout}
                          onChange={e => {
                            const updated = [...missions];
                            updated[idx].payout = Number(e.target.value);
                            setMissions(updated);
                          }}
                          className="w-full bg-slate-900 border border-slate-800 p-1.5 rounded text-emerald-400 font-bold text-[11px]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-slate-400">CATEGORY</label>
                        <input
                          type="text"
                          value={mission.category}
                          onChange={e => {
                            const updated = [...missions];
                            updated[idx].category = e.target.value as any;
                            setMissions(updated);
                          }}
                          className="w-full bg-slate-900 border border-slate-800 p-1.5 rounded text-white text-[11px]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400">SUMMARY</label>
                      <textarea
                        rows={2}
                        value={mission.summary}
                        onChange={e => {
                          const updated = [...missions];
                          updated[idx].summary = e.target.value;
                          setMissions(updated);
                        }}
                        className="w-full bg-slate-900 border border-slate-800 p-1.5 rounded text-slate-300 text-[11px] resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EDIT SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-3 font-mono text-xs">
              <h4 className="font-extrabold text-amber-400 uppercase">WEAPON SKILL LEVELS</h4>
              <div className="space-y-2">
                {weapons.map((w, idx) => (
                  <div key={w.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-4">
                    <span className="font-bold text-amber-300 w-1/3">{w.name}</span>
                    <div className="flex items-center gap-2 flex-1">
                      <span className="text-[10px] text-slate-400">LEVEL</span>
                      <input
                        type="range"
                        min="50"
                        max="100"
                        value={w.level}
                        onChange={e => {
                          const updated = [...weapons];
                          updated[idx].level = Number(e.target.value);
                          setWeapons(updated);
                        }}
                        className="flex-1 accent-amber-400"
                      />
                      <span className="text-emerald-400 font-bold w-12">{w.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPORT / IMPORT JSON */}
          {activeTab === 'json' && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex gap-4">
                <button
                  onClick={handleExportJson}
                  className="px-4 py-2.5 bg-emerald-500 text-slate-950 font-black rounded-xl flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Download className="w-4 h-4" /> Download Config JSON
                </button>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">PASTE CUSTOM JSON TO IMPORT:</label>
                <textarea
                  rows={8}
                  value={jsonInput}
                  onChange={e => setJsonInput(e.target.value)}
                  placeholder="Paste JSON config object here..."
                  className="w-full bg-slate-950 border border-slate-800 p-3 rounded-xl text-amber-300 outline-none resize-none"
                />
              </div>

              <button
                onClick={handleImportJson}
                className="px-4 py-2 bg-purple-600 text-white font-black rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Upload className="w-4 h-4" /> Import JSON Config
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
