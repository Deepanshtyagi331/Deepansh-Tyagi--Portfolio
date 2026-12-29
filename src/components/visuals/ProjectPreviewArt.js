import React from 'react';

export default function ProjectPreviewArt({ type }) {
  switch (type) {
    case 'crm':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#0F172A] via-[#171426] to-[#1E1B4B] p-3 overflow-hidden select-none">
          <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#8B45F7]/25 blur-2xl" />
          <div className="w-full h-full rounded-lg border border-white/10 bg-[#0B1020]/90 p-2.5 flex flex-col gap-2 shadow-inner">
            {/* Top window bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="h-1.5 w-16 rounded-full bg-white/15" />
            </div>
            {/* Dashboard mini grid */}
            <div className="grid grid-cols-3 gap-1.5 flex-1">
              <div className="col-span-2 rounded bg-white/5 p-1.5 flex flex-col justify-between">
                <div className="flex items-end gap-1 h-10 pt-1">
                  <div className="w-1/5 h-4 bg-[#8B45F7]/60 rounded-t" />
                  <div className="w-1/5 h-7 bg-[#A855F7]/75 rounded-t" />
                  <div className="w-1/5 h-5 bg-[#38BDF8]/70 rounded-t" />
                  <div className="w-1/5 h-9 bg-[#FF8A3D]/85 rounded-t" />
                  <div className="w-1/5 h-8 bg-[#A855F7] rounded-t" />
                </div>
                <div className="h-1.5 w-3/4 rounded bg-white/10 mt-1" />
              </div>
              <div className="rounded bg-white/5 p-1.5 flex flex-col justify-between">
                <div className="w-7 h-7 rounded-full border-2 border-[#38BDF8] border-t-[#FF8A3D] mx-auto my-auto" />
                <div className="h-1 w-full rounded bg-white/15" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'yatra':
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#60A5FA] via-[#93C5FD] to-[#E0F2FE] overflow-hidden select-none">
          {/* Sky & Sun */}
          <div className="absolute top-3 right-6 w-8 h-8 rounded-full bg-amber-200/90 blur-[1px]" />
          {/* Mountains */}
          <svg viewBox="0 0 320 180" className="w-full h-full object-cover" preserveAspectRatio="none">
            <path d="M0,120 L55,60 L110,115 L180,45 L255,110 L320,65 L320,180 L0,180 Z" fill="#1E3A5F" opacity="0.75" />
            <path d="M0,130 L85,78 L150,122 L225,70 L320,125 L320,180 L0,180 Z" fill="#0F2942" />
            {/* Lake */}
            <rect x="0" y="122" width="320" height="58" fill="url(#lakeGrad)" />
            {/* Boat silhouette */}
            <path d="M185,134 L235,134 L225,144 L195,144 Z" fill="#FF8A3D" />
            <rect x="206" y="120" width="8" height="14" rx="2" fill="#FFFFFF" opacity="0.9" />
            <defs>
              <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0C4A6E" stopOpacity="0.95" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );

    case 'aym':
      return (
        <div className="relative w-full h-full bg-gradient-to-b from-[#FFEDD5] via-[#FDBA74] to-[#7C2D12] overflow-hidden select-none">
          <div className="absolute inset-0 bg-gradient-to-t from-[#171426]/80 via-transparent to-transparent" />
          {/* Warm Sunrise Glow */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-amber-100/90 blur-md" />
          <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full">
            {/* Distant hills */}
            <path d="M0,145 Q80,120 160,138 T320,132 L320,180 L0,180 Z" fill="#27172E" opacity="0.85" />
            {/* Meditating yoga silhouette */}
            <circle cx="160" cy="76" r="10" fill="#171426" />
            <path d="M148,92 C148,86 172,86 172,92 L178,122 L142,122 Z" fill="#171426" />
            {/* Raised arms */}
            <path d="M150,94 Q134,74 148,54" stroke="#171426" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M170,94 Q186,74 172,54" stroke="#171426" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Lotus legs */}
            <path d="M132,126 Q160,115 188,126 Q160,136 132,126 Z" fill="#171426" />
          </svg>
        </div>
      );

    case 'trivilabs':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#090915] via-[#1B1238] to-[#0E1E40] overflow-hidden select-none flex items-center justify-between px-4">
          <div className="absolute -left-6 top-6 w-24 h-24 rounded-full bg-[#8B45F7]/35 blur-xl" />
          <div className="absolute right-4 bottom-4 w-24 h-24 rounded-full bg-[#38BDF8]/30 blur-xl" />
          {/* TriviLabs Venture Brand Mark */}
          <div className="relative z-10 flex flex-col gap-1">
            <div className="inline-flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#8B45F7] to-[#FF8A3D] flex items-center justify-center text-[11px] font-bold font-display text-white shadow-lg">
                TL
              </span>
              <span className="text-sm font-bold font-display tracking-tight text-white">
                Trivi<span className="text-[#FFAD66]">Labs</span>
              </span>
            </div>
            <span className="text-[10px] text-[#E9DCFF]/80 tracking-wide">
              AI-Powered Solutions
            </span>
          </div>
          {/* Glowing AI Neural Sphere */}
          <svg viewBox="0 0 140 140" className="relative z-10 w-24 h-24 flex-shrink-0">
            <circle cx="70" cy="70" r="42" fill="none" stroke="#8B45F7" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
            <circle cx="70" cy="70" r="26" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.85" />
            <circle cx="70" cy="70" r="9" fill="#A855F7" />
            <line x1="25" y1="42" x2="70" y2="70" stroke="#A855F7" strokeWidth="1.2" opacity="0.7" />
            <line x1="25" y1="98" x2="70" y2="70" stroke="#38BDF8" strokeWidth="1.2" opacity="0.7" />
            <line x1="115" y1="42" x2="70" y2="70" stroke="#FF8A3D" strokeWidth="1.2" opacity="0.7" />
            <line x1="115" y1="98" x2="70" y2="70" stroke="#A855F7" strokeWidth="1.2" opacity="0.7" />
            <circle cx="25" cy="42" r="4" fill="#A855F7" />
            <circle cx="25" cy="98" r="4" fill="#38BDF8" />
            <circle cx="115" cy="42" r="4" fill="#FF8A3D" />
            <circle cx="115" cy="98" r="4" fill="#A855F7" />
          </svg>
        </div>
      );

    case 'holiday':
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#171426] via-[#3B1D5E] to-[#FF8A3D] overflow-hidden select-none">
          {/* Warm Sunset Horizon Glow */}
          <div className="absolute right-6 top-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#FFFBEB] via-[#FFAD66] to-[#FF8A3D] opacity-90 blur-[1px] shadow-[0_0_28px_rgba(255,173,102,0.85)]" />
          <svg viewBox="0 0 320 180" className="relative z-10 w-full h-full" preserveAspectRatio="none">
            {/* Distant Ocean & Horizon */}
            <rect x="0" y="118" width="320" height="62" fill="#10101B" opacity="0.72" />
            <path d="M0,126 Q80,118 160,126 T320,122 L320,180 L0,180 Z" fill="#171426" opacity="0.88" />
            {/* Modern Holiday Villa Silhouette */}
            <rect x="34" y="88" width="112" height="44" rx="4" fill="#10101B" stroke="#E9DCFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <polygon points="26,88 90,62 154,88" fill="#2A1D4A" stroke="#FFAD66" strokeOpacity="0.5" strokeWidth="1.2" />
            {/* Lit Villa Windows */}
            <rect x="50" y="98" width="24" height="20" rx="2" fill="#FFAD66" opacity="0.85" />
            <rect x="82" y="98" width="24" height="20" rx="2" fill="#FF8A3D" opacity="0.8" />
            <rect x="114" y="102" width="18" height="30" rx="2" fill="#E9DCFF" opacity="0.35" />
            {/* Palm Silhouette on Right */}
            <path d="M254,142 Q262,102 250,64" stroke="#10101B" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M250,64 Q228,54 214,68" stroke="#10101B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M250,64 Q274,52 288,68" stroke="#10101B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M250,64 Q240,42 256,36" stroke="#10101B" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      );

    case 'bharatronix':
    default:
      return (
        <div className="relative w-full h-full bg-gradient-to-br from-[#10101B] via-[#1C1733] to-[#261830] overflow-hidden select-none flex items-center justify-center">
          <div className="absolute right-0 top-0 w-24 h-24 rounded-full bg-[#FF8A3D]/25 blur-xl" />
          <svg viewBox="0 0 260 160" className="w-full h-full">
            <rect x="85" y="42" width="90" height="76" rx="10" fill="#171426" stroke="#FF8A3D" strokeWidth="1.5" opacity="0.9" />
            <rect x="103" y="58" width="54" height="44" rx="6" fill="#2A2247" stroke="#A855F7" strokeWidth="1.2" />
            <circle cx="130" cy="80" r="10" fill="#FF8A3D" opacity="0.85" />
            <line x1="55" y1="62" x2="85" y2="62" stroke="#FF8A3D" strokeWidth="2" />
            <line x1="55" y1="98" x2="85" y2="98" stroke="#A855F7" strokeWidth="2" />
            <line x1="175" y1="62" x2="205" y2="62" stroke="#A855F7" strokeWidth="2" />
            <line x1="175" y1="98" x2="205" y2="98" stroke="#FF8A3D" strokeWidth="2" />
          </svg>
        </div>
      );
  }
}
