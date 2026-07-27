import React, { useState } from 'react';
import { 
  Award, 
  ShieldCheck, 
  ExternalLink, 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  Medal, 
  Cloud, 
  Cpu, 
  ShieldAlert, 
  Code2, 
  Radio, 
  Terminal,
  FileText
} from 'lucide-react';
import { Certification } from '../../types';
import { soundEngine } from '../../utils/audioSynth';

interface Props {
  certifications: Certification[];
}

export const CertificationsView: React.FC<Props> = ({ certifications }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['ALL', 'CLOUD', 'CYBERSECURITY', 'AI & ML', 'WEB DEV', 'IOT & TECH'];

  const filteredCerts = certifications.filter(cert => {
    const matchesCategory = activeCategory === 'ALL' || cert.category.toUpperCase() === activeCategory;
    const matchesSearch = 
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (cert.credentialId && cert.credentialId.toLowerCase().includes(searchQuery.toLowerCase())) ||
      cert.skillsVerified.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    soundEngine.playCashRegister();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Cloud': return <Cloud className="w-5 h-5 text-cyan-400" />;
      case 'AI & ML': return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Cybersecurity': return <ShieldAlert className="w-5 h-5 text-red-500" />;
      case 'Web Dev': return <Code2 className="w-5 h-5 text-emerald-400" />;
      default: return <Terminal className="w-5 h-5 text-[#f7ea00]" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-white font-sans">
      {/* Top Header Banner */}
      <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 md:p-8 shadow-[0_0_30px_rgba(247,234,0,0.15)] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Award className="w-64 h-64 text-[#f7ea00]" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#f7ea00] text-black font-black text-xs px-4 py-1.5 uppercase tracking-widest italic shadow-md">
            <Medal className="w-4 h-4 text-black" />
            <span>AUTHENTICATED CREDENTIALS VAULT</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase text-[#f7ea00] font-impact">
            SERVICE MEDALS & CERTIFICATIONS
          </h1>

          <p className="text-neutral-300 text-sm md:text-base font-medium leading-relaxed border-l-4 border-[#f7ea00] pl-4">
            Verified industry certifications, Google Cloud & Oracle credentials, corporate cybersecurity internships, hackathon victories, and technical honors awarded to Preetham Kumar.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-neutral-900 p-4 border-2 border-neutral-800">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                soundEngine.playClick();
                setActiveCategory(cat);
              }}
              className={`px-4 py-2 font-black italic text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#f7ea00] text-black shadow-[0_0_15px_rgba(247,234,0,0.5)]'
                  : 'bg-black text-neutral-400 hover:text-white border border-neutral-800 hover:border-neutral-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search credentials or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border-2 border-neutral-800 focus:border-[#f7ea00] pl-9 pr-4 py-2 text-xs font-mono text-white placeholder-neutral-500 outline-none transition-colors"
          />
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert) => (
          <div
            key={cert.id}
            onClick={() => {
              soundEngine.playClick();
              setSelectedCert(cert);
            }}
            className="bg-[#0a0a0a] border-2 border-neutral-800 hover:border-[#f7ea00] p-6 shadow-xl transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Top Badge Ribbon */}
            <div className="flex justify-between items-start gap-2 mb-4">
              <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1 text-xs font-mono text-neutral-300">
                {getCategoryIcon(cert.category)}
                <span className="font-bold uppercase">{cert.category}</span>
              </div>

              <span className={`px-2.5 py-0.5 text-[10px] font-black uppercase font-mono tracking-widest ${
                cert.badgeType === 'Certified Leader' ? 'bg-[#f7ea00] text-black' :
                cert.badgeType === 'Gold Medal' ? 'bg-amber-500 text-black' :
                cert.badgeType === 'Trophy' ? 'bg-purple-600 text-white' :
                'bg-emerald-600 text-white'
              }`}>
                {cert.badgeType}
              </span>
            </div>

            {/* Certificate Image Preview Thumbnail */}
            {cert.imageUrl && (
              <div className="w-full h-36 bg-black border-2 border-neutral-800 mb-4 overflow-hidden relative group-hover:border-[#f7ea00] transition-colors rounded">
                <img 
                  src={cert.imageUrl} 
                  alt={cert.title}
                  className="w-full h-full object-contain object-center p-1 filter brightness-95 group-hover:brightness-105 group-hover:scale-105 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="bg-[#f7ea00] text-black font-mono font-black text-[10px] px-2.5 py-1 uppercase tracking-wider">
                    CLICK TO EXPAND CERTIFICATE
                  </span>
                </div>
              </div>
            )}

            {/* Cert Title & Issuer */}
            <div className="space-y-2 mb-4 flex-1">
              <h3 className="text-xl font-black italic uppercase text-white group-hover:text-[#f7ea00] transition-colors leading-tight font-impact">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-emerald-400 font-bold uppercase">
                ISSUED BY: {cert.issuer}
              </p>
              <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed mt-2 font-medium">
                {cert.description}
              </p>
            </div>

            {/* Dates & Verified Skills */}
            <div className="space-y-3 pt-4 border-t border-neutral-800 text-xs font-mono">
              <div className="flex justify-between text-neutral-400 text-[11px]">
                <span>ISSUED: {cert.issueDate}</span>
                {cert.expirationDate && <span>EXP: {cert.expirationDate}</span>}
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cert.skillsVerified.slice(0, 3).map((skill, idx) => (
                  <span key={idx} className="bg-neutral-900 text-neutral-300 border border-neutral-800 px-2 py-0.5 text-[10px] font-mono">
                    #{skill}
                  </span>
                ))}
                {cert.skillsVerified.length > 3 && (
                  <span className="text-neutral-500 text-[10px] self-center">
                    +{cert.skillsVerified.length - 3} more
                  </span>
                )}
              </div>

              <div className="pt-2 flex justify-between items-center text-[#f7ea00] font-black italic text-xs uppercase tracking-wider group-hover:underline">
                <span>INSPECT CERTIFICATE DOSSIER</span>
                <ShieldCheck className="w-4 h-4 text-[#f7ea00]" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCerts.length === 0 && (
        <div className="bg-neutral-900 border-2 border-neutral-800 p-12 text-center space-y-3">
          <Award className="w-12 h-12 mx-auto text-neutral-600" />
          <h3 className="text-xl font-black uppercase text-neutral-400">NO MATCHING CERTIFICATIONS FOUND</h3>
          <p className="text-xs font-mono text-neutral-500">Try adjusting your category filter or search terms.</p>
        </div>
      )}

      {/* Certification Detail Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] w-full max-w-2xl p-6 md:p-8 space-y-6 relative shadow-2xl animate-scaleUp">
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b-2 border-neutral-800 pb-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 bg-[#f7ea00] text-black font-black text-xs px-3 py-0.5 uppercase">
                  {getCategoryIcon(selectedCert.category)}
                  <span>{selectedCert.category} CERTIFICATION DOSSIER</span>
                </div>
                <h2 className="text-3xl font-black italic uppercase text-[#f7ea00] font-impact">
                  {selectedCert.title}
                </h2>
                <p className="text-xs font-mono text-emerald-400 font-bold">ISSUING AUTHORITY: {selectedCert.issuer}</p>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="bg-neutral-900 border border-neutral-700 hover:border-red-500 text-neutral-400 hover:text-red-500 font-black px-3 py-1.5 text-xs font-mono uppercase transition-colors"
              >
                CLOSE [ESC]
              </button>
            </div>

            {/* Full Certificate Image Display */}
            {selectedCert.imageUrl && (
              <div className="w-full max-h-72 bg-black border-2 border-neutral-800 overflow-hidden rounded relative">
                <img 
                  src={selectedCert.imageUrl} 
                  alt={selectedCert.title} 
                  className="w-full h-full max-h-72 object-contain mx-auto"
                />
              </div>
            )}

            {/* Description & Overview */}
            <div className="space-y-4 text-xs font-mono">
              <div>
                <p className="text-neutral-400 uppercase font-bold mb-1">CERTIFICATION SYNOPSIS</p>
                <p className="text-neutral-200 leading-relaxed font-sans text-sm">
                  {selectedCert.description}
                </p>
              </div>

              {/* Credential ID section */}
              {selectedCert.credentialId && (
                <div className="p-3 bg-neutral-900 border border-neutral-800 space-y-1.5">
                  <p className="text-neutral-400 font-bold uppercase text-[11px]">CREDENTIAL ID / VERIFICATION SERIAL</p>
                  <div className="flex items-center justify-between gap-3 text-white font-mono text-xs">
                    <span className="truncate text-[#f7ea00]">{selectedCert.credentialId}</span>
                    <button
                      onClick={() => handleCopyId(selectedCert.credentialId!)}
                      className="bg-black hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white px-2.5 py-1 text-[10px] font-bold uppercase flex items-center gap-1 transition-colors"
                    >
                      {copiedId === selectedCert.credentialId ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>COPY ID</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Verified Competencies */}
              <div>
                <p className="text-neutral-400 uppercase font-bold mb-2">VERIFIED TECHNICAL COMPETENCIES</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skillsVerified.map((skill, i) => (
                    <span key={i} className="bg-neutral-900 border border-[#f7ea00]/40 text-[#f7ea00] px-3 py-1 text-xs font-mono font-bold">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4 p-3 bg-neutral-900 border border-neutral-800">
                <div>
                  <p className="text-neutral-500 text-[10px] uppercase font-bold">DATE OF ISSUANCE</p>
                  <p className="text-white font-bold">{selectedCert.issueDate}</p>
                </div>
                <div>
                  <p className="text-neutral-500 text-[10px] uppercase font-bold">VALIDITY PERIOD</p>
                  <p className="text-white font-bold">{selectedCert.expirationDate || 'PERPETUAL / NO EXPIRATION'}</p>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex justify-end gap-3 border-t border-neutral-800">
              <a
                href={selectedCert.certificateUrl || "https://github.com/Preetham869"}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-[#f7ea00] hover:bg-[#e0d400] text-black font-black italic uppercase text-xs tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>VERIFY ON OFFICIAL PORTAL</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
