export default function Demo() {
  return (
    <section className="bg-white py-20 px-6" id="demo">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="flex flex-col relative pb-8">
            {/* First Mockup */}
            <div className="bg-white rounded-[24px] border border-border overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.08)] group w-[85%] relative z-0 hover:z-20 transition-all duration-300">
              <div className="bg-[#f0ebe3] px-4 py-2.5 flex items-center gap-2 border-b border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></div>
                <div className="bg-white rounded-md px-3 py-1 text-[10px] text-text-muted flex-1 ml-2 truncate">🔒 bharatpanchayat.com</div>
              </div>
              <div className="h-[220px] overflow-hidden relative">
                <a href="https://www.bharatpanchayat.com/uchchain-rupbas-bharatpur" target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                  <img src="/live.jpg" alt="Live Demo Preview 1" className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-ink text-white px-5 py-2 rounded-md text-[13px] font-semibold shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Open Live Demo →</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Second Mockup */}
            <div className="bg-white rounded-[24px] border border-border overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.12)] group w-[85%] self-end -mt-20 z-10 hover:z-20 transition-all duration-300">
              <div className="bg-[#f0ebe3] px-4 py-2.5 flex items-center gap-2 border-b border-border">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></div>
                <div className="bg-white rounded-md px-3 py-1 text-[10px] text-text-muted flex-1 ml-2 truncate">🔒 bharatpanchayat.com</div>
              </div>
              <div className="h-[220px] overflow-hidden relative">
                <a href="https://www.bharatpanchayat.com/uchchain-rupbas-bharatpur" target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                  <img src="/live1.jpg" alt="Live Demo Preview 2" className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-ink text-white px-5 py-2 rounded-md text-[13px] font-semibold shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Open Live Demo →</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div>
            {/* <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-forest-light text-forest px-3.5 py-1 rounded mb-3">Live Demo</span> */}
            <h3 className="font-['Sora'] text-[28px] font-extrabold tracking-[-0.5px] mb-2.5">See exactly what your village website will look like.</h3>
            <p className="text-[14px] text-text-muted leading-[1.75]">
              We built a complete working demo for Ramgarh Gram Panchayat — with a village profile, leadership section, scheme information, photo gallery, news board, and a working complaint form. Your site is fully customised to your village.
            </p>
            <div className="flex flex-col gap-4 mt-6">
              <div className="flex gap-3.5 items-start">
                <div className="w-8 h-8 bg-forest rounded-lg text-white text-[13px] font-bold flex items-center justify-center shrink-0 font-['Sora']">1</div>
                <div>
                  <strong className="block text-[14px] font-semibold mb-0.5">Hindi-first design</strong>
                  <span className="text-[13px] text-text-muted">Every section is written so villagers can read and use it on any phone</span>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <div className="w-8 h-8 bg-forest rounded-lg text-white text-[13px] font-bold flex items-center justify-center shrink-0 font-['Sora']">2</div>
                <div>
                  <strong className="block text-[14px] font-semibold mb-0.5">Works on 2G speed</strong>
                  <span className="text-[13px] text-text-muted">Fast, lightweight, loads quickly even in low-connectivity villages</span>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <div className="w-8 h-8 bg-forest rounded-lg text-white text-[13px] font-bold flex items-center justify-center shrink-0 font-['Sora']">3</div>
                <div>
                  <strong className="block text-[14px] font-semibold mb-0.5">Social media fully linked</strong>
                  <span className="text-[13px] text-text-muted">Facebook, YouTube, WhatsApp & Instagram all clickable from the site</span>
                </div>
              </div>
              <div className="flex gap-3.5 items-start">
                <div className="w-8 h-8 bg-forest rounded-lg text-white text-[13px] font-bold flex items-center justify-center shrink-0 font-['Sora']">4</div>
                <div>
                  <strong className="block text-[14px] font-semibold mb-0.5">Village identity front & centre</strong>
                  <span className="text-[13px] text-text-muted">Leadership, village stats, and scheme info — everything in one place</span>
                </div>
              </div>
            </div>
            <div className="mt-7 flex gap-2.5 flex-wrap">
              <a href="https://www.bharatpanchayat.com/uchchain-rupbas-bharatpur" target="_blank" rel="noopener noreferrer" className="bg-saffron text-ink border-none px-7 py-3.5 rounded-[10px] text-[15px] font-bold cursor-pointer no-underline inline-block transition-all duration-150 font-['Sora'] hover:bg-[#FFE133] hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(255,215,0,0.35)]">
                Open Live Demo →
              </a>
              <a href="#lead-form" className="bg-transparent text-forest border-[1.5px] border-forest px-5 py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer no-underline inline-flex items-center transition-all duration-150 hover:bg-forest hover:text-white">
                Request Custom Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
