"use client";
import { useEffect, useState } from "react";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-ink border-t border-white/10 p-4 z-[900] flex justify-center items-center gap-4 flex-wrap shadow-[0_-10px_30px_rgba(0,0,0,0.15)] transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`} id="stickyCta">
      {/* <p className="text-[14px] text-white/80 m-0">🌾 <span className="font-bold text-white">First 50 Gram Panchayats</span> get 20% OFF — Limited offer</p> */}
      <div className="flex gap-2">
        <a
          href="https://wa.me/919829000000?text=Namaste%2C%20mujhe%20GramConnect%20ki%20jaankari%20chahiye"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-saffron text-ink px-[18px] py-2.5 rounded-lg text-[13px] font-bold cursor-pointer no-underline inline-block transition-all duration-150 font-['Sora'] hover:bg-[#FFE133]"
        >
          📲 WhatsApp Us
        </a>
        <a
          href="#lead-form"
          className="bg-white/10 text-white border border-white/20 px-[18px] py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer no-underline inline-block transition-colors duration-150 hover:bg-white/15"
        >
          Get Quote →
        </a>
      </div>
    </div>
  );
}
