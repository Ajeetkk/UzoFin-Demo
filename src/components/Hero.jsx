import React, { useEffect, useRef } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import gsap from 'gsap';
import { playClickSound } from '../utils/sound';

const Hero = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const logosRef = useRef(null);

  useEffect(() => {
    // Initial hero animations
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
    gsap.fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.4 }
    );
    gsap.fromTo(buttonsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.6 }
    );
    gsap.fromTo(logosRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.8 }
    );
  }, []);

  return (
    <section className="min-h-[85vh] flex flex-col items-center justify-center relative pt-24 pb-16 text-center w-full z-10">

      {/* Visual background rings to mimic the design */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[800px] pointer-events-none -z-10 flex items-center justify-center opacity-40">
        <div className="absolute w-[800px] h-[500px] border-[1px] border-purple-500/20 rounded-[50%] animate-[spin_40s_linear_infinite] [transform:rotateX(60deg)]"></div>
        <div className="absolute w-[900px] h-[600px] border-[1px] border-blue-500/20 rounded-[50%] animate-[spin_30s_linear_infinite_reverse] [transform:rotateX(60deg)]"></div>
        <div className="absolute w-[700px] h-[400px] border-[1px] border-pink-500/20 rounded-[50%] animate-[spin_20s_linear_infinite] [transform:rotateX(60deg)]"></div>
      </div>

      {/* Text Content */}
      <div className="w-full max-w-[900px] z-10 flex flex-col items-center mt-12">
        <h1
          ref={titleRef}
          className="text-[48px] md:text-[64px] font-semibold leading-[1.1] tracking-tight mb-6"
        >
          AI-powered <span className="text-gradient">Banking & Payment Solutions</span> <br />
          built for Modern Businesses
        </h1>

        <p
          ref={subtitleRef}
          className="text-[16px] md:text-[18px] text-brand-lightgray mb-10 max-w-2xl font-light leading-relaxed"
        >
          Experience intelligent automation, real-time payments, and seamless financial operations together so you can scale without friction.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center gap-[24px]">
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
            Watch Demo <PlayCircle size={18} />
          </button>
        </div>
      </div>

      {/* Logos Belt */}
      <div ref={logosRef} className="mt-32 w-full flex flex-col items-center">
        <p className="text-[11px] font-semibold text-brand-green tracking-[2px] uppercase mb-8">
          Powering tools and teams for companies around the world
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
          <div className="flex items-center gap-2 font-bold text-xl"><span className="text-orange-500">🦁</span> brave</div>
          <div className="flex items-center gap-2 font-bold text-xl"><span className="text-blue-500">⭕</span> CIRCLE</div>
          <div className="flex items-center gap-2 font-bold text-xl"><span className="text-indigo-500">👾</span> Discord</div>
          <div className="flex items-center gap-2 font-bold text-xl">Google</div>
          <div className="flex items-center gap-2 font-bold text-xl font-serif">Stripe</div>
          <div className="flex items-center gap-2 font-bold text-xl"><span className="text-gray-200">⬛</span> Notion</div>
          <div className="flex items-center gap-2 font-bold text-xl">Microsoft</div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
