export default function Process() {
  return (
    <section className="bg-white py-20 px-6" id="process">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="text-center">
          <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-saffron-light text-saffron-dark px-3.5 py-1 rounded mb-3">How It Works</span>
          <h2 className="font-['Sora'] text-[36px] font-extrabold tracking-tight mb-2.5 leading-[1.15]">Aapka Gaon Digital</h2>
          <p className="text-[16px] text-text-muted max-w-[560px] mx-auto mb-14 leading-[1.7]">
            A simple, WhatsApp-based process designed to work for every Gram Panchayat in Rajasthan — no office visit, no technical knowledge needed.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 relative">
          <div className="hidden md:block absolute top-[27px] left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-forest to-saffron z-0"></div>

          <div className="text-center px-4.5 relative z-10 mb-8 md:mb-0">
            <div className="w-[54px] h-[54px] rounded-full bg-forest text-white font-['Sora'] text-[20px] font-extrabold flex items-center justify-center mx-auto mb-5 border-4 border-stone">1</div>
            <h4 className="text-[14px] font-bold mb-1.5 font-['Sora']">Call or WhatsApp Us</h4>
            <p className="text-[12px] text-text-muted leading-[1.55]">Share your GP name, Sarpanch details, and choose a package. Pay 50% advance via PhonePe or Razorpay instantly.</p>
          </div>

          <div className="text-center px-4.5 relative z-10 mb-8 md:mb-0">
            <div className="w-[54px] h-[54px] rounded-full bg-forest-mid text-white font-['Sora'] text-[20px] font-extrabold flex items-center justify-center mx-auto mb-5 border-4 border-stone">2</div>
            <h4 className="text-[14px] font-bold mb-1.5 font-['Sora']">We Collect Your Content</h4>
            <p className="text-[12px] text-text-muted leading-[1.55]">Our team gathers your photos, village data, leadership bios, and local contacts — all through WhatsApp, in your language.</p>
          </div>

          <div className="text-center px-4.5 relative z-10 mb-8 md:mb-0">
            <div className="w-[54px] h-[54px] rounded-full bg-saffron text-white font-['Sora'] text-[20px] font-extrabold flex items-center justify-center mx-auto mb-5 border-4 border-stone">3</div>
            <h4 className="text-[14px] font-bold mb-1.5 font-['Sora']">We Build Everything</h4>
            <p className="text-[12px] text-text-muted leading-[1.55]">Your website and social media accounts are created and branded. You review and approve before anything goes live.</p>
          </div>

          <div className="text-center px-4.5 relative z-10">
            <div className="w-[54px] h-[54px] rounded-full bg-saffron-dark text-white font-['Sora'] text-[20px] font-extrabold flex items-center justify-center mx-auto mb-5 border-4 border-stone">4</div>
            <h4 className="text-[14px] font-bold mb-1.5 font-['Sora']">Your GP Goes Live</h4>
            <p className="text-[12px] text-text-muted leading-[1.55]">Your village is online. Pay the remaining 50%, share your new website with the whole community, and let the world discover you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
