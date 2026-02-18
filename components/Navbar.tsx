
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-50 nav-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tighter uppercase">
          Luca<span className="text-blue-500">Razlaf</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-[0.2em] uppercase text-gray-500">
          <a href="#problem" className="hover:text-white transition-colors">The Challenge</a>
          <a href="#about" className="hover:text-white transition-colors">Approach</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Work</a>
          <a href="#process" className="hover:text-white transition-colors">Workflow</a>
          <a href="#contact" className="px-6 py-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all">Audit</a>
        </div>
      </div>
    </nav>
  );
};
