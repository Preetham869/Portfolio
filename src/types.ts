export interface ProjectMission {
  id: string;
  title: string;
  codename: string;
  client: string;
  category: 'Full Stack' | 'AI & GenAI' | 'Cloud & Systems' | 'Mobile & Web3' | 'VFX & Games';
  payout: number; // e.g. 2500000 ($2.5M)
  difficulty: number; // 1 to 5 stars
  summary: string;
  objectives: string[];
  techStack: string[];
  demoUrl?: string;
  repoUrl?: string;
  imageSeed: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'CLASSIFIED';
  featured: boolean;
}

export interface WeaponSkill {
  id: string;
  name: string;
  category: 'Front-Arm' | 'Back-Arm' | 'Heavy AI' | 'Special Ops' | 'Tactical DB' | 'Deployment';
  weaponType: 'Pistol' | 'Micro SMG' | 'Shotgun' | 'Sniper' | 'Rocket Launcher' | 'Railgun' | 'Katana' | 'Jetpack' | 'Sticky Bomb';
  level: number; // 0 to 100
  damage: number; // Stat 0-100
  fireRate: number; // Stat 0-100
  range: number; // Stat 0-100
  accuracy: number; // Stat 0-100
  description: string;
  highlights: string[];
  iconName: string;
}

export interface CareerExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  synopsis: string;
  keyHeists: string[];
  technologies: string[];
  reputationGain: string; // e.g. "+50,000 REP"
}

export interface PreethamProfile {
  name: string;
  alias: string;
  title: string;
  tagline: string;
  location: string;
  wantedLevel: number;
  totalBounty: number;
  bio: string;
  reputation: number;
  stats: {
    codingSpeed: number;
    systemDesign: number;
    problemSolving: number;
    uiUxCraft: number;
    stamina: number;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
    website: string;
    phone?: string;
  };
  photoUrl?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: 'Cloud' | 'Cybersecurity' | 'AI & ML' | 'Web Dev' | 'IoT & Tech';
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  badgeType: 'Gold Medal' | 'Certified Leader' | 'Verified Specialist' | 'Trophy';
  description: string;
  skillsVerified: string[];
  certificateUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface RadioStation {
  id: string;
  name: string;
  genre: string;
  host: string;
  color: string;
  freq: string;
}

export interface CheatCode {
  code: string;
  name: string;
  description: string;
  category: 'Gameplay' | 'Visual' | 'Player' | 'Cash';
}
