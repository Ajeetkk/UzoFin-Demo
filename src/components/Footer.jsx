import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full pt-16 pb-8 bg-transparent mt-12 relative z-10 border-t border-white/5">
      <div className="w-full max-w-[1200px] px-4 mx-auto flex flex-col md:flex-row justify-between gap-16 md:gap-8 min-h-[300px]">

        <div className="md:w-1/3 flex flex-col">
          <div className="col-span-1 md:col-span-1 flex flex-col items-start pr-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-4xl font-display font-extrabold tracking-tighter text-white uppercase">Uz<span className="text-cyan-400 inline-block w-6 h-6 rounded-full align-middle relative overflow-hidden"><span className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-cyan-400 opacity-80" style={{ boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.5)' }}></span></span>Fin</span>
            </div>
            <p className="text-xs text-textMuted tracking-[0.2em] uppercase mb-6 font-medium">Connect. Control. Comply</p>
            <p className="text-sm text-textMuted leading-relaxed max-w-[250px]">
              Experience the new age of payments with UzOFin and explore new growth opportunities to reach greater heights
            </p>
          </div>
          {/* <div className="flex items-center gap-2 mb-6 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center relative shadow-[0_0_15px_rgba(168,85,247,0.3)]">
               <div className="w-8 h-8 rounded-full bg-brand-black flex items-center justify-center">
                 <span className="text-white font-bold text-lg">U</span>
               </div>
            </div>
            <span className="text-3xl font-bold tracking-tight">
              Uz<span className="text-gradient-purple">o</span>Fin
            </span>
          </div>
          <p className="text-[14px] text-brand-gray/80 leading-relaxed font-light max-w-xs mb-8">
            Our intelligent financial system automates and simplifies business payments, keeping operations running flawlessly globally.
          </p> */}
          <div className="mt-auto">
            <p className="text-[12px] text-brand-gray/60">&copy; {new Date().getFullYear()} UzoFin Inc. All rights reserved.</p>
          </div>
        </div>

        <div className="md:w-2/3 flex flex-wrap gap-x-16 gap-y-12 md:justify-end">
          <div className="flex flex-col gap-5 min-w-[120px]">
            <h4 className="font-semibold text-white/90 text-[15px] mb-2 tracking-wide">Companys</h4>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">About Us</a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Pricing</a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Term</a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Privacy Policy</a>
          </div>

          <div className="flex flex-col gap-5 min-w-[120px]">
            <h4 className="font-semibold text-white/90 text-[15px] mb-2 tracking-wide">Products</h4>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Experience</a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Support</a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light">Contact</a>
          </div>

          <div className="flex flex-col gap-5 min-w-[120px]">
            <h4 className="font-semibold text-white/90 text-[15px] mb-2 tracking-wide">Social</h4>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light flex items-center gap-3">
              <span className="w-5 h-5 flex items-center justify-center bg-white/10 rounded-full text-[10px]">&times;</span> X (Twitter)
            </a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light flex items-center gap-3">
              <span className="w-5 h-5 flex items-center justify-center bg-white/10 rounded-full text-[10px]">in</span> LinkedIn
            </a>
            <a href="#" className="text-[14px] text-brand-gray hover:text-white transition-colors font-light flex items-center gap-3">
              <span className="w-5 h-5 flex items-center justify-center bg-white/10 rounded-full text-[10px]">fb</span> Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
