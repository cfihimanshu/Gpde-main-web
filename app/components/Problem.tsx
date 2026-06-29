export default function Problem() {
  return (
    <section className="bg-white py-20 px-6" id="problem">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>

            <h2 className="font-['Sora'] text-[32px] md:text-[36px] font-extrabold tracking-tight mb-2.5 leading-[1.15]">
              Aapka Gaon Kadi Mehnat Karta Hai. Ab Ise Duniya Ko Dikhane Ka Waqt Hai.
            </h2>
            <p className="text-[16px] text-text-muted max-w-[560px] mb-7 leading-[1.7]">
              Aaj ke digital zamane mein panchayat ka online hona zaroori hai. Ek website aur social media ke bina, gaon walo tak sahi jankari pahunchana bahut mushkil hai.
            </p>
            <div className="flex flex-col gap-4">
              <div className="bg-white border border-border rounded-[18px] p-[22px] cursor-pointer hover:shadow-sm transition-shadow">
                <h4 className="text-[15px] font-bold my-1 font-['Sora']">Rajasthan ke Gram Panchayat</h4>
                <p className="text-[13px] text-text-muted">Bahut kam panchayaton ki internet par achhi pehchan hai. Har gaon digital hone ka haqdar hai.</p>
              </div>
              <div className="bg-white border border-border rounded-[18px] p-[22px] cursor-pointer hover:shadow-sm transition-shadow">
                <div className="font-['Sora'] text-[40px] font-extrabold text-forest-light tracking-[-2px] leading-none">0</div>
                <h4 className="text-[15px] font-bold my-1 font-['Sora']">Jyadatar Gaon Online Nahi Hain</h4>
                <p className="text-[13px] text-text-muted">Sarkari yojanao ki jankari, jaruri number aur khabrein internet se gayab hain.</p>
              </div>
              <div className="bg-white border border-border rounded-[18px] p-[22px] cursor-pointer hover:shadow-sm transition-shadow">
                <div className="font-['Sora'] text-[40px] font-extrabold text-forest-light tracking-[-2px] leading-none">10Cr+</div>
                <h4 className="text-[15px] font-bold my-1 font-['Sora']">Gaon walo ke paas Smartphone hai</h4>
                <p className="text-[13px] text-text-muted">Log internet chala rahe hain, bas aapke panchayat ko online aana baaki hai.</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-ink to-ink-mid rounded-[28px] p-[30px] border border-white/5">
            <div className="text-white/40 text-[11px] font-bold tracking-[1px] uppercase mb-4">
              Pehle vs Ab (Digital Panchayat)
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#c0392b33]">❌</div>
              <div>
                <strong className="text-[13px] text-white block">Koi Website Nahi</strong>
                <span className="text-[12px] text-white/40">Yojanao aur khabro ki online jankari nahi milti thi</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#1d9e7533]">✅</div>
              <div>
                <strong className="text-[13px] text-white block">Panchayat ki Apni Website — 7 Din Mein</strong>
                <span className="text-[12px] text-white/40">Sari jankari, directory, aur khabrein — sab Hindi mein</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#c0392b33]">❌</div>
              <div>
                <strong className="text-[13px] text-white block">Koi Social Media Nahi</strong>
                <span className="text-[12px] text-white/40">Gaon ke ache kaam aur update logo tak nahi pahunchte</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#1d9e7533]">✅</div>
              <div>
                <strong className="text-[13px] text-white block">Facebook, YouTube & WhatsApp</strong>
                <span className="text-[12px] text-white/40">Pura gaon ek sath connected aur updated rahega</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#c0392b33]">❌</div>
              <div>
                <strong className="text-[13px] text-white block">Yojanaon Ka Pata Nahi</strong>
                <span className="text-[12px] text-white/40">Jankari na hone se log sarkari labh nahi le paate</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#1d9e7533]">✅</div>
              <div>
                <strong className="text-[13px] text-white block">Sari Yojanaein Ek Jagah</strong>
                <span className="text-[12px] text-white/40">Kisko kya labh mil sakta hai, sab saaf-saaf Hindi mein</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#c0392b33]">❌</div>
              <div>
                <strong className="text-[13px] text-white block">Shikayatein Kagazon Mein Gum</strong>
                <span className="text-[12px] text-white/40">Samasyayein likhi jati hain par unka hal der se hota hai</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3">
              <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[18px] shrink-0 bg-[#1d9e7533]">✅</div>
              <div>
                <strong className="text-[13px] text-white block">Online Shikayat Portal</strong>
                <span className="text-[12px] text-white/40">Shikayat darj karein, track karein aur jaldi hal payein</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
