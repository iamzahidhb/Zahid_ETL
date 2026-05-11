import React from 'react';

export const EndeavourLogo: React.FC<{ className?: string }> = ({ className = "h-10" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Spheres and Curves Graphic */}
      <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="50" r="20" fill="#2d8a4d" />
        <circle cx="50" cy="40" r="15" fill="#3b82f6" fillOpacity="0.8" />
        <circle cx="65" cy="65" r="12" fill="#0f172a" />
        <path d="M20 70C20 70 40 30 80 50" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 50C10 50 50 10 90 40" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
      
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black tracking-tighter text-[#2d8a4d]">ENDEAVOUR</span>
        </div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] -mt-1">Technologies Ltd.</span>
      </div>
    </div>
  );
};
