import React, { useEffect, useState } from 'react';
import { STORE_CONFIG } from '../data/catalog';

export const AnnouncementBar: React.FC = () => {
  const messages = STORE_CONFIG.announcements;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [messages.length, paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative z-50 flex h-9 w-full items-center justify-center overflow-hidden border-b border-[#C9AD91]/15 bg-[#241713] px-4 text-[#F8F4ED]"
    >
      <div className="relative flex h-full w-full max-w-4xl items-center justify-center overflow-hidden">
        {messages.map((msg, idx) => {
          const isActive = idx === activeIndex;
          return (
            <p
              key={msg}
              aria-hidden={!isActive}
              className={`absolute inset-x-0 flex items-center justify-center text-center text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'translate-y-0 opacity-100'
                  : idx < activeIndex
                  ? '-translate-y-4 opacity-0'
                  : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="truncate text-[#E5D4C0]">{msg}</span>
            </p>
          );
        })}
      </div>
    </div>
  );
};
