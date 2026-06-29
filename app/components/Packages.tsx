"use client";
import { useEffect, useRef } from "react";
import anime from "animejs";

export default function Packages() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            
            // Animate headers
            anime({
              targets: '.pkg-header',
              translateY: [30, 0],
              opacity: [0, 1],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(100)
            });

            // Animate package cards
            anime({
              targets: '.pkg-card',
              translateY: [80, 0],
              opacity: [0, 1],
              scale: [0.95, 1],
              duration: 1000,
              easing: 'easeOutElastic(1, .8)',
              delay: anime.stagger(150, { start: 300 })
            });

            // Animate features
            anime({
              targets: '.pkg-card li',
              translateX: [-10, 0],
              opacity: [0, 1],
              duration: 400,
              easing: 'easeOutQuad',
              delay: anime.stagger(50, { start: 800 })
            });

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-stone py-20 px-6" id="packages" ref={containerRef}>
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="text-center">
          <span className="pkg-header inline-block text-[11px] font-bold tracking-[1px] uppercase bg-saffron-light text-saffron-dark px-3.5 py-1 rounded mb-3 opacity-0">Our Packages</span>
          <h2 className="pkg-header font-['Sora'] text-[36px] font-extrabold tracking-tight mb-2.5 leading-[1.15] opacity-0">Teen Packages — Har Panchayat Ke Liye</h2>
          <p className="pkg-header text-[16px] text-text-muted max-w-[560px] mx-auto mb-14 leading-[1.7] opacity-0">
            Three packages built for different needs — from a simple village web presence to a full community media platform. All delivered within 14 days.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PACKAGE 1 */}
          <div className="pkg-card bg-white border-[1.5px] border-border rounded-[28px] p-[30px] relative transition-all duration-200 cursor-pointer hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] opacity-0">
            <span className="text-[11px] font-bold tracking-[0.8px] uppercase bg-forest-light text-forest px-3.5 py-1.5 rounded-[5px] inline-block mb-4.5">🌱 Pehchaan Package</span>
            <div className="font-['Sora'] text-[44px] font-extrabold tracking-[-2px] leading-none mb-1">
              <sup className="text-[18px] font-semibold align-top mt-2.5 inline-block">₹</sup>50,000
            </div>
            <div className="text-[13px] text-text-muted mb-5.5 leading-[1.4]">Pehchaan Package — Your village, online for the first time</div>
            <div className="h-px bg-border my-5"></div>
            <ul className="flex flex-col gap-[11px] mb-[26px]">
              {[
                "Custom Gram Panchayat Website",
                "Village Profile & Demographics",
                "Government Scheme Info Page",
                "Local Services Directory",
                "Photo Gallery",
                "News & Notice Board",
                "Contact & Complaint Form",
                "Google Maps Integration",
                "Mobile-First, Hindi-First Design",
                "1 Year Hosting Included",
                "Leader Profile Page"
              ].map((feature, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-[13px] leading-[1.4] opacity-0">
                  <span className="w-[18px] h-[18px] rounded-full bg-forest-light text-forest text-[10px] font-bold flex items-center justify-center shrink-0 mt-px">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="block w-full p-3.5 rounded-[10px] text-[14px] font-bold text-center cursor-pointer no-underline font-['Sora'] transition-colors duration-150 bg-forest text-white hover:bg-ink-mid">
              Get Started →
            </a>
            <p className="text-[11px] text-center text-text-light mt-2.5">Delivered in 7 days · 50% advance</p>
          </div>

          {/* PACKAGE 2 FEATURED */}
          <div className="pkg-card bg-ink border-[1.5px] border-saffron rounded-[28px] p-[30px] relative transition-all duration-200 cursor-pointer hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] text-white opacity-0">
            <div className="absolute -top-[14px] left-1/2 -translate-x-1/2 bg-saffron text-ink text-[11px] font-bold px-[18px] py-1 rounded-[20px] whitespace-nowrap font-['Sora']">⭐ Sabse Lokpriya</div>
            <span className="text-[11px] font-bold tracking-[0.8px] uppercase bg-[#ef9f2733] text-saffron px-3.5 py-1.5 rounded-[5px] inline-block mb-4.5">🌻 Janjudaav Package</span>
            <div className="font-['Sora'] text-[44px] font-extrabold tracking-[-2px] leading-none mb-1 text-white">
              <sup className="text-[18px] font-semibold align-top mt-2.5 inline-block text-white">₹</sup>1,00,000
            </div>
            <div className="text-[13px] text-white/45 mb-5.5 leading-[1.4]">Janjudaav Package — Build a real community audience online</div>
            <div className="h-px bg-white/10 my-5"></div>
            <ul className="flex flex-col gap-[11px] mb-[26px]">
              {[
                "Everything in Pehchaan Package",
                "Citizen Grievance Portal",
                "Government Scheme Aggregator",
                "YouTube Channel Setup & Branding",
                "Facebook Page Setup & Design",
                "WhatsApp Broadcast Channel",
                "2 Social Media Accounts Managed",
                "8 Posts/Month (Hindi Content)",
                "Monthly Reach Report",
                "1 Year Social Media Support"
              ].map((feature, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-[13px] leading-[1.4] text-white/80 opacity-0">
                  <span className="w-[18px] h-[18px] rounded-full bg-[#1d9e754d] text-forest-mid text-[10px] font-bold flex items-center justify-center shrink-0 mt-px">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="block w-full p-3.5 rounded-[10px] text-[14px] font-bold text-center cursor-pointer no-underline font-['Sora'] transition-colors duration-150 bg-saffron text-ink hover:bg-[#FFE133]">
              Get Started →
            </a>
            <p className="text-[11px] text-center text-white/30 mt-2.5">Delivered in 10 days · 50% advance</p>
          </div>

          {/* PACKAGE 3 */}
          <div className="pkg-card bg-white border-[1.5px] border-border rounded-[28px] p-[30px] relative transition-all duration-200 cursor-pointer hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] opacity-0">
            <span className="text-[11px] font-bold tracking-[0.8px] uppercase bg-violet-light text-violet px-3.5 py-1.5 rounded-[5px] inline-block mb-4.5">🌳 Vishwaas Package</span>
            <div className="font-['Sora'] text-[44px] font-extrabold tracking-[-2px] leading-none mb-1">
              <sup className="text-[18px] font-semibold align-top mt-2.5 inline-block">₹</sup>3,00,000
            </div>
            <div className="text-[13px] text-text-muted mb-5.5 leading-[1.4]">Vishwaas Package — Full digital authority & community trust</div>
            <div className="h-px bg-border my-5"></div>
            <ul className="flex flex-col gap-[11px] mb-[26px]">
              {[
                "Everything in Janjudaav Package",
                "Personal Brand Website",
                "Full Social Media Management",
                "Facebook & Google Ad Campaigns",
                "YouTube Channel Growth Strategy",
                "Community Brand Identity Kit",
                "Monthly Video Content (4 videos)",
                "Audience Growth Analytics",
                "Quarterly Strategy Consultation",
                "Direct Support from CTPL Team"
              ].map((feature, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-[13px] leading-[1.4] opacity-0">
                  <span className="w-[18px] h-[18px] rounded-full bg-forest-light text-forest text-[10px] font-bold flex items-center justify-center shrink-0 mt-px">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#lead-form" className="block w-full p-3.5 rounded-[10px] text-[14px] font-bold text-center cursor-pointer no-underline font-['Sora'] transition-colors duration-150 bg-violet text-white hover:bg-[#423aaa]">
              Get Started →
            </a>
            <p className="text-[11px] text-center text-text-light mt-2.5">Delivered in 14 days · 50% advance</p>
          </div>
        </div>
      </div>
    </section>
  );
}
