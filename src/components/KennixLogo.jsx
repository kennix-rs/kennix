import React from 'react';

// The KENNIX logo (silver roof and "K", gold "ENNIX"), cut out of its black ground so it
// sits on the page's own background: tone "dark" (silver and gold) or "light" (graphite and gold).
export default function KennixLogo({ size = "md", className = "", tone = "dark" }) {
  const sizeMap = {
    sm: "h-10 min-[360px]:h-12 sm:h-14",
    // The site header: a little smaller on phones under 390px, so the city picker and menu fit beside it.
    nav: "h-9 min-[360px]:h-10 min-[390px]:h-12 sm:h-14",
    md: "h-14 sm:h-16",
    lg: "h-16 sm:h-20",
    xl: "h-20 sm:h-24",
  };

  const heightClass = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center cursor-pointer select-none group ${className}`}>
      <img
        src={tone === "light" ? "/kennix-wordmark-light.png" : "/kennix-wordmark.png"}
        alt="KENNIX"
        width={862}
        height={307}
        className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.015]`}
      />
    </div>
  );
}
