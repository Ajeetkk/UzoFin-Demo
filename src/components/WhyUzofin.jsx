import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const whyFeatures = [
  {
    title: "Global Account",
    desc: "Banking, payments, and investments in one place."
  },
  {
    title: "Instant Transactions",
    desc: "Instant bank validation, verification, and financial operations."
  },
  {
    title: "Unified Dashboard",
    desc: "Manage banking, payments, and more from a single view."
  },
  {
    title: "Premium Providers",
    desc: "Partnering with global networks for seamless transactions."
  },
  {
    title: "Enterprise-Grade Security",
    desc: "Bank-level encryption and compliance."
  },
  {
    title: "Developer-Friendly APIs",
    desc: "Build, integrate, and scale faster."
  }
];

const WhyUzofin = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: containerRef.current, start: "top 80%" } }
    );

    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.1 * index, scrollTrigger: { trigger: containerRef.current, start: "top 70%" } }
      );
    });
  }, []);

  return (
    <section className="w-full flex flex-col items-center py-24 px-4 relative z-10 max-w-[1200px] mx-auto">
      <div ref={containerRef} className="text-center mb-16 max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-[32px] md:text-[48px] font-semibold mb-6 tracking-tight">
          Why <span className="text-gradient">UzOfin?</span>
        </h2>
        <p className="text-[14px] md:text-[16px] text-brand-lightgray leading-relaxed max-w-3xl font-light">
          Success is a journey to mastery in the craft of business operations. Generate diverse financial flows effectively using our unified tools. Stay updated with real-time trends, automate tasks, and extract insights from any account. A faster, smarter way to do business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {whyFeatures.map((feature, idx) => (
          <div
            key={idx}
            ref={el => cardsRef.current[idx] = el}
            className="animate-marquee flex flex-col p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-purple-500/30 hover:bg-[#111111] transition-all cursor-pointer group h-full"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[17px] font-medium text-white">{feature.title}</h3>
              <ArrowRight size={18} className="text-brand-gray group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-[13px] text-brand-gray leading-relaxed font-light">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyUzofin;
