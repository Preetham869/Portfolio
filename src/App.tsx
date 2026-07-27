import React, { useState, useEffect } from 'react';
import { 
  INITIAL_PROFILE, 
  INITIAL_WEAPONS, 
  INITIAL_MISSIONS, 
  INITIAL_EXPERIENCE, 
  INITIAL_CERTIFICATIONS,
  RADIO_STATIONS, 
  CHEAT_CODES 
} from './data/portfolioData';
import { PreethamProfile, WeaponSkill, ProjectMission, CareerExperience, Certification } from './types';
import { soundEngine } from './utils/audioSynth';
import { GtaLoadingScreen } from './components/GtaLoadingScreen';
import { GtaHud } from './components/GtaHud';
import { GtaMiniMap } from './components/GtaMiniMap';
import { GtaWeaponWheel } from './components/GtaWeaponWheel';
import { GtaPhone } from './components/GtaPhone';
import { GtaPauseMap } from './components/GtaPauseMap';
import { GtaCheatConsole } from './components/GtaCheatConsole';
import { GtaVfxCanvas } from './components/GtaVfxCanvas';
import { GtaCustomizerModal } from './components/GtaCustomizerModal';
import { GtaCursor } from './components/GtaCursor';

import { HeroView } from './components/views/HeroView';
import { ArsenalView } from './components/views/ArsenalView';
import { MissionsView } from './components/views/MissionsView';
import { CareerView } from './components/views/CareerView';
import { CertificationsView } from './components/views/CertificationsView';
import { ContactView } from './components/views/ContactView';

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [activeTab, setActiveTab] = useState<'hero' | 'arsenal' | 'missions' | 'career' | 'certifications' | 'contact'>('hero');

  // Persistent State for Preetham's custom edits
  const [profile, setProfile] = useState<PreethamProfile>(() => {
    const saved = localStorage.getItem('preetam_profile');
    return saved ? { ...INITIAL_PROFILE, ...JSON.parse(saved), photoUrl: '/preetham-photo.jpeg', socialLinks: { ...INITIAL_PROFILE.socialLinks, ...(JSON.parse(saved).socialLinks || {}) } } : INITIAL_PROFILE;
  });

  const [weapons, setWeapons] = useState<WeaponSkill[]>(() => {
    const saved = localStorage.getItem('preetam_weapons');
    return saved ? JSON.parse(saved) : INITIAL_WEAPONS;
  });

  const [missions, setMissions] = useState<ProjectMission[]>(() => {
    const saved = localStorage.getItem('preetam_missions');
    return saved ? JSON.parse(saved) : INITIAL_MISSIONS;
  });

  const [experiences, setExperiences] = useState<CareerExperience[]>(() => {
    const saved = localStorage.getItem('preetam_experiences');
    return saved ? JSON.parse(saved) : INITIAL_EXPERIENCE;
  });

  const [certifications, setCertifications] = useState<Certification[]>(() => {
    return INITIAL_CERTIFICATIONS;
  });

  // Game Stats & HUD State
  const [wantedLevel, setWantedLevel] = useState(profile.wantedLevel);
  const [cashBounty, setCashBounty] = useState(profile.totalBounty);
  const [health, setHealth] = useState(100);
  const [armor, setArmor] = useState(100);
  const [selectedWeapon, setSelectedWeapon] = useState<WeaponSkill>(weapons[0]);

  // Overlays
  const [isWeaponWheelOpen, setIsWeaponWheelOpen] = useState(false);
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const [isPauseMapOpen, setIsPauseMapOpen] = useState(false);
  const [isCheatConsoleOpen, setIsCheatConsoleOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  // Radio state
  const [radioIndex, setRadioIndex] = useState(0);
  const [isRadioPlaying, setIsRadioPlaying] = useState(true);

  // VFX States
  const [isGodMode, setIsGodMode] = useState(false);
  const [isNightVision, setIsNightVision] = useState(false);
  const [isMatrixRain, setIsMatrixRain] = useState(false);
  const [isSpeedLines, setIsSpeedLines] = useState(false);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('preetam_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('preetam_weapons', JSON.stringify(weapons));
  }, [weapons]);

  useEffect(() => {
    localStorage.setItem('preetam_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('preetam_experiences', JSON.stringify(experiences));
  }, [experiences]);

  useEffect(() => {
    localStorage.setItem('preetam_certifications', JSON.stringify(certifications));
  }, [certifications]);

  // Global Keyboard Shortcuts (TAB -> Weapon wheel, P -> Phone, ~ -> Cheat console)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'Tab') {
        e.preventDefault();
        soundEngine.playClick();
        setIsWeaponWheelOpen(prev => !prev);
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        soundEngine.playClick();
        setIsPhoneOpen(prev => !prev);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleToggleRadio();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        soundEngine.playClick();
        setIsPauseMapOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [radioIndex, isRadioPlaying]);

  // Global Click → Gunshot SFX on every click/button interaction
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Don't fire on text inputs/textareas to avoid annoying repetition while typing
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
      soundEngine.playGunshot();
    };

    window.addEventListener('click', handleGlobalClick, true);
    return () => window.removeEventListener('click', handleGlobalClick, true);
  }, []);

  const handleToggleRadio = () => {
    soundEngine.playClick();
    if (isRadioPlaying) {
      soundEngine.stopRadio();
      setIsRadioPlaying(false);
    } else {
      const nextIndex = (radioIndex + 1) % RADIO_STATIONS.length;
      setRadioIndex(nextIndex);
      soundEngine.playRadioStation(RADIO_STATIONS[nextIndex].id);
      setIsRadioPlaying(true);
    }
  };

  const handleExecuteCheat = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'PANZER') {
      setIsGodMode(true);
      setArmor(100);
      setHealth(100);
      setWantedLevel(5);
      soundEngine.playSiren();
    } else if (clean === 'LAWYERUP') {
      setWantedLevel(0);
      soundEngine.playCashRegister();
    } else if (clean === 'TURTLE') {
      setHealth(100);
      setArmor(100);
      soundEngine.playCashRegister();
    } else if (clean === 'FULLCLIP') {
      soundEngine.playGunshot();
      setIsWeaponWheelOpen(true);
    } else if (clean === 'GODMODE') {
      setIsGodMode(prev => !prev);
      soundEngine.playCashRegister();
    } else if (clean === 'MAKEITRAIN') {
      setCashBounty(prev => prev + 100000);
      setIsSpeedLines(true);
      setTimeout(() => setIsSpeedLines(false), 3000);
      soundEngine.playCashRegister();
    } else if (clean === 'NIGHTVISION') {
      setIsNightVision(prev => !prev);
      soundEngine.playClick();
    } else if (clean === 'SLOMO') {
      setIsMatrixRain(prev => !prev);
      soundEngine.playClick();
    }
  };

  const handleResetDefaults = () => {
    localStorage.removeItem('preetam_profile');
    localStorage.removeItem('preetam_weapons');
    localStorage.removeItem('preetam_missions');
    localStorage.removeItem('preetam_experiences');
    localStorage.removeItem('preetam_certifications');
    setProfile(INITIAL_PROFILE);
    setWeapons(INITIAL_WEAPONS);
    setMissions(INITIAL_MISSIONS);
    setExperiences(INITIAL_EXPERIENCE);
    setCertifications(INITIAL_CERTIFICATIONS);
    setSelectedWeapon(INITIAL_WEAPONS[0]);
    soundEngine.playCashRegister();
  };

  if (!hasStarted) {
    return (
      <GtaLoadingScreen
        characterName={profile.name}
        onEnter={() => setHasStarted(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col font-sans relative selection:bg-[#f7ea00] selection:text-black">
      {/* Custom Gaming Crosshair Cursor */}
      <GtaCursor />

      {/* Background VFX Shader Canvas */}
      <GtaVfxCanvas
        isGodMode={isGodMode}
        isNightVision={isNightVision}
        isMatrixRain={isMatrixRain}
        isRainWeather={false}
        isSpeedLines={isSpeedLines}
      />

      {/* Top HUD Navigation & Stats */}
      <GtaHud
        activeTab={activeTab}
        setActiveTab={(tab: string) => setActiveTab(tab as any)}
        wantedLevel={wantedLevel}
        setWantedLevel={setWantedLevel}
        cashBounty={cashBounty}
        health={health}
        armor={armor}
        onOpenWeaponWheel={() => setIsWeaponWheelOpen(true)}
        onOpenPhone={() => setIsPhoneOpen(true)}
        onToggleRadio={handleToggleRadio}
        onOpenCheatConsole={() => setIsCheatConsoleOpen(true)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        onOpenPauseMap={() => setIsPauseMapOpen(true)}
        isRadioPlaying={isRadioPlaying}
        currentRadioName={RADIO_STATIONS[radioIndex]?.name || 'VCR SYNTHWAVE'}
      />

      {/* Main Container Views */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 pb-32 z-20">
        {activeTab === 'hero' && (
          <HeroView
            profile={profile}
            equippedWeapon={selectedWeapon}
            onNavigateToTab={(tab: string) => setActiveTab(tab as any)}
            onOpenWeaponWheel={() => setIsWeaponWheelOpen(true)}
            onOpenPhone={() => setIsPhoneOpen(true)}
          />
        )}

        {activeTab === 'arsenal' && (
          <ArsenalView
            weapons={weapons}
            selectedWeapon={selectedWeapon}
            onSelectWeapon={setSelectedWeapon}
            onOpenWeaponWheel={() => setIsWeaponWheelOpen(true)}
          />
        )}

        {activeTab === 'missions' && (
          <MissionsView
            missions={missions}
            onCollectPayout={(amount) => setCashBounty(prev => prev + amount)}
          />
        )}

        {activeTab === 'career' && (
          <CareerView
            experiences={experiences}
          />
        )}

        {activeTab === 'certifications' && (
          <CertificationsView
            certifications={certifications}
          />
        )}

        {activeTab === 'contact' && (
          <ContactView
            profile={profile}
            onOpenPhone={() => setIsPhoneOpen(true)}
          />
        )}
      </main>

      {/* Bottom Mini-Map Radar */}
      <GtaMiniMap
        activeTab={activeTab}
        setActiveTab={(tab: string) => setActiveTab(tab as any)}
        onOpenPauseMap={() => setIsPauseMapOpen(true)}
        health={health}
        armor={armor}
      />

      {/* Radial Weapon Wheel Overlay */}
      <GtaWeaponWheel
        isOpen={isWeaponWheelOpen}
        onClose={() => setIsWeaponWheelOpen(false)}
        weapons={weapons}
        selectedWeapon={selectedWeapon}
        onSelectWeapon={setSelectedWeapon}
      />

      {/* iFruit Smartphone Overlay */}
      <GtaPhone
        isOpen={isPhoneOpen}
        onClose={() => setIsPhoneOpen(false)}
        profile={profile}
        cheats={CHEAT_CODES}
        onActivateCheat={handleExecuteCheat}
      />

      {/* Pause Menu Full Interactive Map Overlay */}
      <GtaPauseMap
        isOpen={isPauseMapOpen}
        onClose={() => setIsPauseMapOpen(false)}
        onSelectWaypoint={(tab: string) => setActiveTab(tab as any)}
      />

      {/* Cheat Terminal Console Overlay */}
      <GtaCheatConsole
        isOpen={isCheatConsoleOpen}
        onClose={() => setIsCheatConsoleOpen(false)}
        onExecuteCheat={handleExecuteCheat}
      />

      {/* Preetam's Admin Portfolio Customizer Drawer */}
      <GtaCustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        profile={profile}
        setProfile={setProfile}
        weapons={weapons}
        setWeapons={setWeapons}
        missions={missions}
        setMissions={setMissions}
        experiences={experiences}
        setExperiences={setExperiences}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
