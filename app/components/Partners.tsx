"use client";
import { useState } from "react";

export default function Partners() {
  const [activePill, setActivePill] = useState("Jaipur");

  const districts = [
    { name: "Jaipur", active: true },
    { name: "Ajmer", active: true },
    { name: "Jodhpur", active: false },
    { name: "Kota", active: false },
    { name: "Bikaner", active: false },
    { name: "Udaipur", active: false },
    { name: "Alwar", soon: true },
    { name: "Sikar", soon: true },
    { name: "Bhilwara", soon: true },
    { name: "Barmer", soon: true },
    { name: "Nagaur", soon: true },
    { name: "Tonk", soon: true },
  ];

  return (
    <section className="bg-white py-20 px-6" id="partners">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="bg-gradient-to-br from-ink to-ink-mid rounded-[28px] p-[30px] md:p-[50px] border border-white/5 flex flex-col md:flex-row gap-10 md:gap-14 items-center mb-10">
          <div className="flex-1">
            <p className="text-white/55 text-[11px] font-bold tracking-[1px] uppercase mb-2">
              District Partner Program
            </p>
            <div className="font-['Sora'] text-[28px] md:text-[34px] font-extrabold text-white tracking-tight leading-[1.1] mb-4">
              Become the VikasMitra partner for your district.
            </div>
            <p className="text-[15px] text-white/60 leading-[1.65]">
              Earn 15% commission on every GP sale in your district. We provide full training, sales kit, brochures, and backend support. You bring the local connections.
            </p>
            <div className="flex gap-4 mt-5 flex-wrap">
              <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-[12px] text-white/60">
                <strong className="block text-[18px] text-saffron mb-0.5 font-['Sora']">15%</strong>Commission per sale
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-[12px] text-white/60">
                <strong className="block text-[18px] text-saffron mb-0.5 font-['Sora']">₹2,000</strong>Referral bonus per GP
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-[12px] text-white/60">
                <strong className="block text-[18px] text-saffron mb-0.5 font-['Sora']">33</strong>Districts in Rajasthan
              </div>
            </div>
          </div>
          <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto">
            <a href="#lead-form" className="bg-saffron text-ink border-none px-7 py-3.5 rounded-[10px] text-[15px] font-bold text-center cursor-pointer no-underline transition-all duration-150 font-['Sora'] hover:bg-[#FFE133] hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(255,215,0,0.35)] block">
              Apply as District Partner →
            </a>
            <a href="https://wa.me/919829000000?text=Mujhe%20GramConnect%20district%20partner%20banna%20hai" target="_blank" rel="noopener noreferrer" className="bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-[10px] text-[15px] font-semibold text-center cursor-pointer no-underline transition-colors duration-150 hover:bg-white/15 block">
              WhatsApp Us
            </a>
          </div>
        </div>
        <p className="text-[13px] text-text-muted mt-7 mb-4 font-semibold">
          Districts where we are actively onboarding partners:
        </p>
        <div className="flex flex-wrap gap-2.5">
          {districts.map((d) => {
            const isSoon = d.soon;
            const isActive = activePill === d.name;
            const baseClasses = "px-4 py-2 rounded-[20px] text-[13px] font-semibold border transition-all duration-200 flex items-center gap-1.5 cursor-pointer";
            const soonClasses = isSoon ? "bg-stone border-border text-text-light opacity-50 cursor-not-allowed" : "";
            const activeClasses = isActive && !isSoon ? "bg-forest border-forest text-white" : "";
            const inactiveClasses = !isActive && !isSoon ? "bg-white border-border text-text-muted hover:border-forest-mid hover:text-forest-mid" : "";

            return (
              <div
                key={d.name}
                className={`${baseClasses} ${soonClasses} ${activeClasses} ${inactiveClasses}`}
                onClick={() => !d.soon && setActivePill(d.name)}
              >
                {d.name} {d.active && "✓"}
              </div>
            );
          })}
        </div>
        {/* <p className="text-[11px] text-text-light mt-2.5">
          Faded = coming soon &nbsp;·&nbsp; Solid = partner slots open now
        </p> */}
      </div>
    </section>
  );
}
