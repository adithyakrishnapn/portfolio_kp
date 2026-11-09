import React, { useState } from 'react';

export default function Navbar({ onOpenSection, onHoverChange }) {
  const [activeTab, setActiveTab] = useState(null);

  const navItems = [
    { id: 'work', label: 'WORK' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-30 flex justify-center items-center pointer-events-none px-4">
      <nav
        className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full frosted-glass border border-white/20 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (onOpenSection) onOpenSection(item.id);
              }}
              onMouseEnter={() => onHoverChange && onHoverChange(true)}
              onMouseLeave={() => onHoverChange && onHoverChange(false)}
              className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-[0.18em] transition-all duration-200 select-none ${
                isActive
                  ? 'text-white bg-white/20 shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              [{item.label}]
            </button>
          );
        })}
      </nav>
    </header>
  );
}
