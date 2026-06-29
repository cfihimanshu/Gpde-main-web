"use client";
import { useEffect, useState } from "react";

export default function LeadPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      setIsOpen(window.location.hash === "#lead-form");
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);

    // Auto open every 10 seconds if not submitted
    const interval = setInterval(() => {
      if (typeof window !== 'undefined' && window.localStorage.getItem('lead_form_submitted') === 'true') {
        clearInterval(interval);
        return;
      }
      setIsOpen(prev => {
        if (!prev) return true;
        return prev;
      });
    }, 10000);

    return () => {
      window.removeEventListener("hashchange", handleHash);
      clearInterval(interval);
    };
  }, []);

  const closePopup = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    window.history.pushState(null, "", window.location.pathname + window.location.search);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm" onClick={closePopup}>
      <div className="bg-white rounded-[24px] p-8 w-full max-w-[500px] relative shadow-[0_20px_60px_rgba(0,0,0,0.2)] animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
        <button onClick={closePopup} className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-stone hover:bg-border text-ink font-bold transition-colors cursor-pointer">✕</button>
        <h3 className="font-['Sora'] text-[24px] font-extrabold mb-2 leading-[1.15]">Get Your Panchayat Online</h3>
        <p className="text-[13px] text-text-light mb-6">Fill in your details and our sales team will contact you within 24 hours.</p>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-ink">Your Name</label>
            <input type="text" placeholder="e.g. Ramesh Singh" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-ink">Mobile Number</label>
            <input type="text" placeholder="+91 XXXXX XXXXX" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-ink">Gram Panchayat Name</label>
            <input type="text" placeholder="e.g. Ramgarh GP" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-ink">Remarks (Optional)</label>
            <textarea placeholder="Any specific questions or requirements?" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)] resize-y min-h-[80px]" />
          </div>
          <button className="w-full py-4 mt-2 rounded-xl font-bold text-[15px] cursor-pointer bg-forest text-white hover:bg-ink-mid transition-colors font-['Sora']" onClick={() => {
            if (typeof window !== 'undefined') window.localStorage.setItem('lead_form_submitted', 'true');
            alert('Lead Submitted successfully! Our team will call you shortly.');
            closePopup();
          }}>
            Submit Details →
          </button>
        </div>
      </div>
    </div>
  );
}
