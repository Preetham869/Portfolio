import React from 'react';
import { Briefcase, Calendar, MapPin, Award, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CareerExperience } from '../../types';

interface Props {
  experiences: CareerExperience[];
}

export const CareerView: React.FC<Props> = ({ experiences }) => {
  return (
    <div className="space-y-8 animate-fadeIn text-white font-sans">
      <div className="bg-[#0a0a0a] border-4 border-[#f7ea00] p-6 md:p-8 shadow-2xl">
        <div className="flex items-center gap-2 text-[#f7ea00] font-mono text-xs uppercase tracking-widest font-black">
          <Briefcase className="w-4 h-4 text-[#f7ea00]" />
          <span>SYNDICATE CRIMINAL RECORD & CAREER MILESTONES</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black italic uppercase text-[#f7ea00] font-impact">
          CAREER SYNDICATE HISTORY
        </h2>
        <p className="text-neutral-300 text-xs md:text-sm mt-1 font-medium">
          Chronological timeline of organizations led and key infrastructure heists accomplished.
        </p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 md:before:left-8 before:w-1 before:bg-[#f7ea00]">
        {experiences.map((exp, idx) => (
          <div key={exp.id} className="relative pl-12 md:pl-16 group">
            {/* Timeline Blip Badge */}
            <div className="absolute left-3 md:left-5 top-1.5 -translate-x-1/2 w-7 h-7 bg-[#f7ea00] border-2 border-black font-black text-black text-xs flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform font-impact">
              {idx + 1}
            </div>

            <div className="bg-neutral-900/90 border-2 border-neutral-800 hover:border-[#f7ea00] p-6 transition-all space-y-4 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                <div>
                  <span className="text-[#f7ea00] font-mono font-black text-xs uppercase tracking-wider">
                    {exp.organization} • {exp.location}
                  </span>
                  <h3 className="text-2xl font-black italic uppercase text-white mt-0.5 font-impact">{exp.role}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="bg-neutral-950 border border-neutral-800 text-neutral-300 font-mono font-bold text-xs px-3 py-1">
                    {exp.period}
                  </span>
                  <span className="bg-[#f7ea00] text-black font-mono font-black text-xs px-3 py-1">
                    {exp.reputationGain}
                  </span>
                </div>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed">
                {exp.synopsis}
              </p>

              <div className="space-y-1.5 bg-neutral-950 p-4 border border-neutral-800">
                <span className="text-xs font-mono font-black text-[#f7ea00] uppercase tracking-wider block">KEY ACCOMPLISHMENTS</span>
                {exp.keyHeists.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-mono text-neutral-300 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#f7ea00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {exp.technologies.map((tech, i) => (
                  <span key={i} className="bg-neutral-800 border border-neutral-700 text-neutral-200 text-[11px] font-mono font-bold px-3 py-1">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
