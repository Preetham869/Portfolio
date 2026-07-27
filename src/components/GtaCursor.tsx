import React, { useState, useEffect } from 'react';

export const GtaCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if mouse is hovering over interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer');
        setIsHovered(!!isInteractive);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsMouseDown(true);
      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClicks(prev => [...prev.slice(-4), newClick]);
      setTimeout(() => {
        setClicks(prev => prev.filter(c => c.id !== newClick.id));
      }, 500);
    };

    const handleMouseUp = () => {
      setIsMouseDown(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Click Muzzle Flash Ripples */}
      {clicks.map(c => (
        <div
          key={c.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f7ea00] animate-ping"
          style={{
            left: c.x,
            top: c.y,
            width: '48px',
            height: '48px',
            animationDuration: '0.4s'
          }}
        />
      ))}

      {/* Main Reticle Pointer */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isMouseDown ? 0.8 : isHovered ? 1.3 : 1})`
        }}
      >
        {/* Outer Reticle Ring */}
        <div
          className={`relative rounded-full border-2 transition-colors duration-200 flex items-center justify-center ${
            isHovered
              ? 'w-10 h-10 border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.8)]'
              : 'w-7 h-7 border-[#f7ea00] bg-black/20 shadow-[0_0_10px_rgba(247,234,0,0.5)]'
          }`}
        >
          {/* Center Target Dot */}
          <div
            className={`rounded-full transition-colors ${
              isHovered ? 'w-2 h-2 bg-red-500' : 'w-1.5 h-1.5 bg-[#f7ea00]'
            }`}
          />

          {/* Cardinal Reticle Ticks */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-0.5 h-1.5 ${
              isHovered ? 'bg-red-500' : 'bg-[#f7ea00]'
            }`}
          />
          <div
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-0.5 h-1.5 ${
              isHovered ? 'bg-red-500' : 'bg-[#f7ea00]'
            }`}
          />
          <div
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 h-0.5 w-1.5 ${
              isHovered ? 'bg-red-500' : 'bg-[#f7ea00]'
            }`}
          />
          <div
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 h-0.5 w-1.5 ${
              isHovered ? 'bg-red-500' : 'bg-[#f7ea00]'
            }`}
          />

          {/* Target Lock Brackets when Hovered */}
          {isHovered && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[8px] font-mono font-black text-red-500 whitespace-nowrap bg-black/80 px-1 border border-red-500/50 uppercase tracking-tighter">
              TARGET LOCKED
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
