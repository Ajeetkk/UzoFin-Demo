import React from 'react';
import { ArrowRight } from 'lucide-react';
import { playClickSound } from '../utils/sound';

const ApiSection = () => {
  return (
    <section className="w-full flex flex-col items-center py-32 px-4 relative z-10 overflow-hidden">
      
      <div className="text-center mb-12 max-w-3xl relative z-20">
        <h2 className="text-[32px] md:text-[48px] font-semibold mb-6 tracking-tight">
          Build Faster with Our <span className="text-gradient">Powerful API's</span>
        </h2>
        <p className="text-[14px] md:text-[16px] text-brand-lightgray font-light">
          Integrate with our developer-friendly APIs designed for speed, scale, and security.
        </p>
      </div>

      {/* Flowing Lines & Button Central Area */}
      <div className="w-full max-w-[1200px] h-[300px] relative flex items-center justify-center -mt-10">
        
        {/* Abstract lines imitating the API data flow */}
        <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1200 300" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Top wave */}
            <path d="M0,150 C300,50 900,250 1200,150" stroke="url(#paint0_linear)" strokeWidth="1" />
            <path d="M0,160 C300,60 900,260 1200,160" stroke="url(#paint0_linear)" strokeWidth="0.5" opacity="0.5" />
            {/* Middle straight-ish lines grouping */}
            <path d="M0,150 C400,150 450,150 500,150 C550,150 650,150 700,150 C750,150 800,150 1200,150" stroke="url(#paint0_linear)" strokeWidth="2" />
            <path d="M0,155 C350,155 450,180 500,200 C550,220 650,220 700,200 C750,180 850,155 1200,155" stroke="url(#paint0_linear)" strokeWidth="1" />
            <path d="M0,145 C350,145 450,120 500,100 C550,80 650,80 700,100 C750,120 850,145 1200,145" stroke="url(#paint0_linear)" strokeWidth="1" />
            
            {/* Bottom wave */}
            <path d="M0,150 C300,250 900,50 1200,150" stroke="url(#paint0_linear)" strokeWidth="1" />
            
            <defs>
              <linearGradient id="paint0_linear" x1="0" y1="150" x2="1200" y2="150" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4ade80" stopOpacity="0" />
                <stop offset="0.2" stopColor="#3b82f6" />
                <stop offset="0.5" stopColor="#a855f7" />
                <stop offset="0.8" stopColor="#3b82f6" />
                <stop offset="1" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Central glowing background for button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[60px] bg-purple-600/30 filter blur-[30px] rounded-full point-events-none"></div>

        <button 
          onClick={playClickSound}
          className="relative z-30 flex items-center gap-2 px-8 py-3 bg-[#11052C] border border-purple-500/50 text-white rounded-full font-medium text-[13px] hover:scale-105 hover:bg-[#1A0B3D] transition-all shadow-[0_0_20px_rgba(168,85,247,0.6)]"
        >
          Read API docs <ArrowRight size={14} className="text-purple-400" />
        </button>

      </div>

    </section>
  );
};

export default ApiSection;
