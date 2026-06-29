"use client";
import { useEffect, useRef } from "react";
import anime from "animejs";

export default function Benefits() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate headers
            anime({
              targets: '.benefit-header',
              translateY: [40, 0],
              opacity: [0, 1],
              duration: 800,
              easing: 'easeOutExpo',
              delay: anime.stagger(150)
            });

            // Animate cards
            anime({
              targets: '.benefit-card',
              translateY: [60, 0],
              opacity: [0, 1],
              scale: [0.9, 1],
              duration: 1000,
              easing: 'easeOutElastic(1, .8)',
              delay: anime.stagger(200, { start: 400 })
            });

            // Animate list items inside cards
            anime({
              targets: '.benefit-card li',
              translateX: [-20, 0],
              opacity: [0, 1],
              duration: 600,
              easing: 'easeOutQuad',
              delay: anime.stagger(100, { start: 800 })
            });

            // Animate trust banner
            anime({
              targets: '.benefit-banner',
              translateY: [40, 0],
              opacity: [0, 1],
              duration: 1000,
              easing: 'easeOutExpo',
              delay: 800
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
    <section className="bg-stone py-24 px-6 relative overflow-hidden" id="benefits" ref={containerRef}>
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="text-center mb-16 max-w-[800px] mx-auto">
          <h2 className="benefit-header font-['Sora'] text-[32px] md:text-[44px] font-extrabold text-ink leading-[1.2] mb-4 opacity-0">
            Empowering Every Voice in the Village
          </h2>
          <p className="benefit-header text-[16px] text-text-muted leading-[1.6] opacity-0">
            A digital Panchayat doesn't just look good—it fundamentally changes how a village operates, making it more transparent, efficient, and connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sarpanch Card */}
          <div className="benefit-card bg-white rounded-[24px] p-8 border border-border shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-transform duration-300 opacity-0">
            <div className="w-14 h-14 bg-saffron/10 rounded-2xl flex items-center justify-center text-[24px] mb-6">
              👨🏽‍💼
            </div>
            <h3 className="font-['Sora'] text-[20px] font-bold text-ink mb-3">For the Sarpanch</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Builds a strong, modern political image across the district.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Direct communication with 100% of villagers via WhatsApp.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Showcase development work and achievements publicly.
              </li>
            </ul>
          </div>

          {/* Secretary Card */}
          <div className="benefit-card bg-white rounded-[24px] p-8 border border-border shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-transform duration-300 opacity-0">
            <div className="w-14 h-14 bg-forest/10 rounded-2xl flex items-center justify-center text-[24px] mb-6">
              📝
            </div>
            <h3 className="font-['Sora'] text-[20px] font-bold text-ink mb-3">For the Secretary</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Reduces manual paperwork and physical queues at the office.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Centralized digital dashboard for grievance management.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Easy compliance with Digital India transparency mandates.
              </li>
            </ul>
          </div>

          {/* Villagers Card */}
          <div className="benefit-card bg-white rounded-[24px] p-8 border border-border shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-transform duration-300 opacity-0">
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-[24px] mb-6">
              👨‍👩‍👧‍👦
            </div>
            <h3 className="font-['Sora'] text-[20px] font-bold text-ink mb-3">For the Villagers</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Access government scheme information 24/7 from home.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Submit complaints and track status online anonymously.
              </li>
              <li className="flex items-start gap-2.5 text-[14px] text-text-muted opacity-0">
                <span className="text-forest mt-0.5">✓</span>
                Stay updated with village news through official channels.
              </li>
            </ul>
          </div>
        </div>


      </div>
    </section>
  );
}
