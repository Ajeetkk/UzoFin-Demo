import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "AI Banking",
    description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.",
    statValue: "* $3.899",
    statLabel: "MONTHLY REVENUE"
  },
  {
    title: "Payments",
    description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.",
    statValue: "* 1,489",
    statLabel: "SUCCESSFUL DEALS"
  },
  {
    title: "Payouts",
    description: "Build automated payouts flow globally, manage payouts easily and effectively using our APIs.",
    statValue: "* $22,231,189 USD",
    statLabel: "TOTAL PAYOUTS"
  },
  {
    title: "Merchant Onboarding",
    description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.",
    statValue: "* 692k",
    statLabel: "ACTIVE MERCHANTS GLOBALLY"
  }
];

const Features = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(containerRef.current, 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );

    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(card, 
        { opacity: 0, x: 30 }, 
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.6, 
          delay: index * 0.15, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          }
        }
      );
    });
  }, []);

  return (
    <section className="w-full flex-col md:flex-row flex justify-between items-start max-w-[1200px] mx-auto mt-16 mb-24 px-4 gap-12 relative z-10">
      
      {/* Left Column: Title */}
      <div ref={containerRef} className="w-full md:w-[45%] flex flex-col items-start pr-12 md:sticky md:top-32">
        <h2 className="text-[32px] md:text-[40px] font-semibold mb-6 leading-[1.2] tracking-tight">
          Our Intelligent <br/>
          Financial Suite
        </h2>
        <p className="text-[16px] text-brand-lightgray leading-relaxed max-w-sm font-light">
          Experience intelligent automation, real-time payments, and seamless financial operations together so you can scale without friction.
        </p>
      </div>

      {/* Right Column: Features Grid */}
      <div className="w-full md:w-[55%] grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
        {features.map((feature, index) => (
          <div 
            key={index}
            ref={el => cardsRef.current[index] = el}
            className="flex flex-col group cursor-default"
          >
            <div className="w-8 h-[2px] bg-gradient-brand mb-6"></div>
            <h3 className="text-xl font-medium mb-3">{feature.title}</h3>
            <p className="text-[13px] text-brand-gray leading-relaxed mb-8 font-light min-h-[60px]">
              {feature.description}
            </p>
            
            <div className="mt-auto">
              <div className="text-[16px] font-semibold text-white mb-1">{feature.statValue}</div>
              <div className="text-[9px] font-semibold text-brand-gray tracking-[1px] uppercase">{feature.statLabel}</div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Features;
