import React from 'react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', showSlogan = false, size = 'md' }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8 text-base' : size === 'lg' ? 'w-14 h-14 text-2xl' : 'w-10 h-10 text-xl';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-tech PYE emblem */}
      <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-purple-600 font-extrabold text-white shadow-lg shadow-cyan-500/20 ring-1 ring-white/20 ${iconSize}`}>
        <span className="tracking-tighter">PYE</span>
        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-300"></span>
        </span>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight text-white ${titleSize}`}>
            PYE
          </span>
          <span className="text-cyan-400 font-semibold text-xs tracking-wider uppercase px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
            CS
          </span>
        </div>
        <span className="text-[11px] font-medium tracking-wider text-slate-300 uppercase mt-0.5">
          Computer Science
        </span>
        {showSlogan && (
          <span className="text-[10px] text-cyan-400/90 italic font-mono mt-0.5">
            Learn Today, Innovate Tomorrow
          </span>
        )}
      </div>
    </div>
  );
};
