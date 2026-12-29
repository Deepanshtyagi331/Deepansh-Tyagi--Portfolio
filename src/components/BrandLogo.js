import React from 'react';

export default function BrandLogo({ className = '', size = 'md' }) {
  const boxSize = size === 'sm' ? 'w-8 h-8 text-xs' : 'w-10 h-10 text-sm';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <span
        className={`${boxSize} rounded-xl bg-gradient-to-br from-[#FF8A3D] via-[#A855F7] to-[#8B45F7] flex items-center justify-center font-bold font-display text-white shadow-glow-purple tracking-tight`}
      >
        DT
      </span>
    </span>
  );
}
