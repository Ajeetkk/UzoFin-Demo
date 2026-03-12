import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Stats = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 80%' } }
    );
  }, []);

  return (
    <section ref={containerRef} className="w-full flex-col md:flex-row flex justify-between items-start max-w-[1200px] mx-auto mt-24 mb-16 px-4 gap-12 relative z-10">

      {/* Left Column: Title and 3D Asset */}
      <div className="w-full md:w-[45%] flex flex-col items-start relative">
        <h2 className="text-[32px] md:text-[40px] font-semibold leading-[1.2] mb-16 tracking-tight">
          Your Business Pays Are Now <br />
          Faster and Secure
        </h2>

        {/* Placeholder for the 3D animated torus knot */}
        <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] relative mt-10 md:mt-24 self-center group">
          <div className="absolute inset-0 bg-gradient-brand rounded-full filter blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
          {/* Abstract CSS shapes to resemble the 3D knot */}
          <div className="absolute inset-4 border-[3px] border-purple-500/40 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[spin_10s_linear_infinite] [transform:rotateX(40deg)]"></div>
          <div className="absolute inset-8 border-[3px] border-orange-500/40 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-[spin_15s_linear_infinite_reverse] [transform:rotateY(40deg)]"></div>
          <div className="absolute inset-12 border-[3px] border-blue-500/40 rounded-[50%_50%_20%_80%/20%_80%_50%_50%] animate-[spin_20s_linear_infinite] [transform:rotateZ(40deg)]"></div>
          <div className="absolute inset-16 border-[3px] border-green-500/40 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-[spin_25s_linear_infinite_reverse] [transform:rotateX(60deg)]"></div>
        </div>
      </div>

      {/* Right Column: Stats */}
      <div className="w-full md:w-[45%] flex flex-col gap-12 mt-10 md:mt-0 pt-4 px-4 md:px-0">
        <div className="flex flex-col">
          <span className="text-[64px] font-medium leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500 mb-2">11.5M+</span>
          <span className="text-[11px] font-semibold text-brand-gray tracking-[2px] uppercase">Transaction with efficiency</span>
        </div>

        <div className="flex flex-col">
          <span className="text-[64px] font-medium leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 mb-2">99.9%</span>
          <span className="text-[11px] font-semibold text-brand-gray tracking-[2px] uppercase">Success rate every logs</span>
        </div>

        <div className="flex flex-col">
          <span className="text-[64px] font-medium leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400 mb-2">70% <span className="font-light text-[32px] text-brand-green">Faster</span></span>
          <span className="text-[11px] font-semibold text-brand-gray tracking-[2px] uppercase">Faster than the competition in seconds</span>
        </div>
      </div>

    </section>
  );
};

export default Stats;
