import React from 'react';
import { ArrowRight } from 'lucide-react';
import { playClickSound } from '../utils/sound';

const CtaSection = () => {
  return (
    <section className="w-full flex flex-col items-center py-32 px-4 relative z-10 overflow-hidden">
      
      {/* Background glow for CTA */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-purple-600/20 rounded-[50%] blur-[80px] pointer-events-none"></div>

      {/* Decorative 3D elements (CSS abstract) */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-full w-[40px] h-[40px] rounded-full bg-gradient-brand blur-[2px] opacity-70 animate-pulse"></div>
      <div className="absolute top-1/2 right-1/3 translate-x-1/2 translate-y-full w-[60px] h-[40px] rounded-[50%] bg-blue-500 blur-[3px] opacity-50 [transform:rotate(30deg)] animate-pulse"></div>

      <div className="text-center max-w-4xl relative z-10 flex flex-col items-center">
        <h2 className="text-[48px] md:text-[64px] font-semibold mb-12 leading-[1.1] tracking-tight">
          The future of your <br/>
          industry <span className="text-gradient-purple">starts here</span>
        </h2>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-[24px]">
          <button 
            onClick={playClickSound}
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-brand text-white rounded-full font-medium text-[15px] hover:scale-105 transition-transform shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            Get started <ArrowRight size={18} />
          </button>
          <button 
            onClick={playClickSound}
            className="flex items-center gap-2 px-8 py-3.5 bg-transparent border border-white/20 rounded-full font-medium text-[15px] text-white hover:bg-white/5 transition-colors"
          >
            Contact sales
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
