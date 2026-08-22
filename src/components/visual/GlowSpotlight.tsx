import React from 'react';

export const GlowSpotlight: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Top Left Sky Blue Glow */}
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] bg-sky-200/50 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
      
      {/* Center Right Indigo Glow */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-indigo-100/60 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Center Left Violet Glow */}
      <div className="absolute top-2/3 -left-24 w-[400px] h-[400px] bg-purple-100/50 rounded-full blur-[110px] pointer-events-none" />
      
      {/* Bottom Right Emerald Glow */}
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-emerald-100/40 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Clean Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
    </div>
  );
};
