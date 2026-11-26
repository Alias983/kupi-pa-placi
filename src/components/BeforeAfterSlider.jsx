import React, { useState } from 'react';

export default function BeforeAfterSlider({ expectedUrl, realityUrl, title }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e) => {
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (x / container.width) * 100));
    setSliderPos(percentage);
  };

  return (
    <div 
      className="relative w-full h-72 md:h-80 overflow-hidden select-none bg-slate-900 cursor-ew-resize rounded-t-2xl group"
      onMouseMove={(e) => isDragging && handleMove(e)}
      onTouchMove={(e) => handleMove(e)}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      {/* REALITY IMAGE (Background / Desna strana) */}
      <img
        src={realityUrl}
        alt={`${title} - Stvarnost`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute top-3 right-3 bg-red-600/90 backdrop-blur-md text-white text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md pointer-events-none">
        😭 Šta je stiglo
      </div>

      {/* EXPECTED IMAGE (Foreground / Leva strana - clipped) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={expectedUrl}
          alt={`${title} - Očekivano`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur-md text-white text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md pointer-events-none">
          ✨ Na slici sa neta
        </div>
      </div>

      {/* DELILAC / SLIDER HANDLE */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-xs shadow-xl border-2 border-red-500">
          ↔
        </div>
      </div>

      {/* Hint za korisnika na dnu */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm text-slate-300 text-[10px] px-2.5 py-0.5 rounded-full pointer-events-none transition-opacity duration-300 opacity-80 group-hover:opacity-100">
        Prevucite prstom za pre/posle
      </div>
    </div>
  );
}
