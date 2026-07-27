import React, { useState, useEffect } from 'react';
import { Terminal, X, Zap, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audioSynth';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCheat: (code: string) => void;
}

export const GtaCheatConsole: React.FC<Props> = ({ isOpen, onClose, onExecuteCheat }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([
    "LOS SANTOS CHEAT ENGINE READY.",
    "Type 'PANZER', 'LAWYERUP', 'TURTLE', 'GODMODE', 'MAKEITRAIN', 'FULLCLIP', 'SLOMO'."
  ]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          soundEngine.playClick();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim().toUpperCase();
    if (!clean) return;

    soundEngine.playCashRegister();
    onExecuteCheat(clean);
    setHistory(prev => [...prev, `> ${clean}`, `CHEAT ACTIVATED: ${clean}`]);
    setInputVal('');
  };

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl p-4 animate-slideDown select-none font-mono">
      <div className="bg-slate-950/95 border-2 border-purple-500/80 rounded-2xl shadow-[0_0_40px_rgba(168,85,247,0.5)] overflow-hidden text-white">
        {/* Console Header */}
        <div className="bg-purple-950/80 border-b border-purple-800/60 p-3 flex justify-between items-center text-xs">
          <div className="flex items-center gap-2 text-purple-300 font-bold">
            <Terminal className="w-4 h-4 text-purple-400" />
            <span>CHEAT ENGINE CONSOLE (~ / `)</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Console Log */}
        <div className="p-4 h-36 overflow-y-auto space-y-1 text-xs text-purple-200 scrollbar-none bg-black/60 font-mono">
          {history.map((line, idx) => (
            <p key={idx} className={line.startsWith('>') ? 'text-amber-400 font-bold' : 'text-purple-300'}>
              {line}
            </p>
          ))}
        </div>

        {/* Console Input Form */}
        <form onSubmit={handleSubmit} className="p-3 bg-slate-900 border-t border-purple-900/60 flex items-center gap-2">
          <span className="text-purple-400 font-bold text-sm">&gt;</span>
          <input
            type="text"
            autoFocus
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder="TYPE CHEAT CODE (e.g. PANZER, GODMODE)..."
            className="flex-1 bg-transparent text-amber-300 font-bold text-sm outline-none placeholder:text-slate-600 uppercase"
          />
          <button
            type="submit"
            className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase cursor-pointer"
          >
            EXECUTE
          </button>
        </form>
      </div>
    </div>
  );
};
