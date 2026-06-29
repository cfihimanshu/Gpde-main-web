export default function Testimonials() {
  return (
    <section className="bg-stone py-20 px-6" id="testimonials">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        {/* <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-forest-light text-forest px-3.5 py-1 rounded mb-3">Community Voices</span> */}
        <h2 className="font-['Sora'] text-[36px] font-extrabold tracking-tight mb-2.5 leading-[1.15]">Gaon Walon Ki Baat</h2>
        <p className="text-[16px] text-text-muted max-w-[560px] mb-12 leading-[1.7]">What Gram Panchayat leaders say after their village went digital with GramConnect.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-border rounded-[18px] p-6 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5">
            <div className="text-saffron text-[14px] mb-2.5">★★★★★</div>
            <div className="text-[30px] text-forest-light font-['Sora'] leading-none mb-2.5">"</div>
            <p className="text-[14px] leading-[1.7] text-text-muted mb-5 italic">
              GramConnect ne humare gaon ko digital nakshe par daal diya. Ab log website se scheme ki jaankari lete hain. Panchayat ki saakh badhi hai.
            </p>
            <div className="flex items-center gap-3">
              <img className="w-11 h-11 rounded-full object-cover border-2 border-forest-light" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Sarpanch" />
              <div>
                <div className="text-[13px] font-bold">Ramesh Singh Meena</div>
                <div className="text-[11px] text-text-light">Sarpanch, Ramgarh GP · Jaipur</div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-border rounded-[18px] p-6 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5">
            <div className="text-saffron text-[14px] mb-2.5">★★★★★</div>
            <div className="text-[30px] text-forest-light font-['Sora'] leading-none mb-2.5">"</div>
            <p className="text-[14px] leading-[1.7] text-text-muted mb-5 italic">
              Facebook aur WhatsApp channel se gaon ke sabhi log jud gaye hain. Har notice ab sabko mil jati hai. Janjudaav package bahut kaam ka hai.
            </p>
            <div className="flex items-center gap-3">
              <img className="w-11 h-11 rounded-full object-cover border-2 border-forest-light" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" alt="Sarpanch" />
              <div>
                <div className="text-[13px] font-bold">Priya Devi Gurjar</div>
                <div className="text-[11px] text-text-light">Sarpanch, Chandlai GP · Ajmer</div>
              </div>
            </div>
          </div>
          <div className="bg-white border border-border rounded-[18px] p-6 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5">
            <div className="text-saffron text-[14px] mb-2.5">★★★★★</div>
            <div className="text-[30px] text-forest-light font-['Sora'] leading-none mb-2.5">"</div>
            <p className="text-[14px] leading-[1.7] text-text-muted mb-5 italic">
              7 din mein website live ho gayi, sab WhatsApp par hua. Gaon mein dikhai toh sab hairaan. CTPL team ne bahut accha kaam kiya. Sach mein garv mahsoos hua.
            </p>
            <div className="flex items-center gap-3">
              <img className="w-11 h-11 rounded-full object-cover border-2 border-forest-light" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80" alt="Sarpanch" />
              <div>
                <div className="text-[13px] font-bold">Mahendra Prajapat</div>
                <div className="text-[11px] text-text-light">Gram Sachiv, Kaladera GP · Jaipur</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
