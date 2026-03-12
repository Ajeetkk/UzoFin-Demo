import React from 'react';
import { playClickSound } from '../utils/sound';

const cards = [
  { title: "Scalability & Integration" },
  { title: "Step-by-step guide" },
  { title: "SaaS based solution" },
  { title: "More flexibility" }
];

const IndustryStandard = () => {
  return (
    <section className="w-full flex flex-col items-center py-24 px-4 relative z-10 max-w-[1200px] mx-auto overflow-visible">
      
      <div className="text-center mb-16 max-w-3xl flex flex-col items-center">
        <h3 className="text-brand-gray text-[13px] tracking-widest uppercase mb-4 font-semibold">24/7 support</h3>
        <h2 className="text-[32px] md:text-[48px] font-semibold mb-6 tracking-tight">
          Industry <span className="text-gradient-purple">Standard</span>
        </h2>
      </div>

      <div className="w-full relative">
        {/* Glow behind cards */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[100px] bg-purple-600/10 filter blur-[60px] rounded-full pointer-events-none z-0"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full relative z-10">
          {cards.map((card, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-purple-500/40 hover:bg-[#111111] transition-all cursor-pointer group flex flex-col items-start h-full min-h-[250px] shadow-lg">
              <h4 className="text-[18px] font-medium mb-4 text-white leading-tight">{card.title}</h4>
              <p className="text-[#888888] text-[13px] leading-relaxed mb-8 flex-grow font-light">
                Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit the copywriter to be designed, know more.
              </p>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default IndustryStandard;
