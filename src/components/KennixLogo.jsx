import React from 'react';

// The KENNIX logo: silver and gold on black, with the gold arcs.
export default function KennixLogo({ size = "md", className = "" }) {
  const sizeMap = {
    sm: "h-11 sm:h-14",
    md: "h-14 sm:h-16",
    lg: "h-16 sm:h-20",
    xl: "h-20 sm:h-24",
  };

  const heightClass = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center cursor-pointer select-none group ${className}`}>
      <img
        src="/kennix-logo-tile.jpg"
        alt="KENNIX"
        width={790}
        height={300}
        className={`${heightClass} w-auto rounded-xl bg-black object-contain shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-transform duration-300 group-hover:scale-[1.015]`}
      />
    </div>
  );
}
