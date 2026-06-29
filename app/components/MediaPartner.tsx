export default function MediaPartner() {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="media-partner">
      <div className="max-w-[1440px] md:px-10 mx-auto px-6">
        <div className="text-center mb-16">
          {/* <span className="text-forest font-semibold text-[14px] uppercase tracking-wider mb-2 block">Collaboration</span> */}
          <h2 className="text-[32px] md:text-[42px] font-bold text-ink mb-4 leading-[1.2]">
            Our <span className="text-forest">Media Partner</span>
          </h2>
          <p className="text-[16px] md:text-[18px] text-text-muted max-w-[600px] mx-auto">
            Proudly partnered with Channel009, a leading news platform, to amplify our reach and keep communities well-informed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <div className="bg-cream p-8 rounded-3xl shadow-sm border border-border mb-8 inline-block">
              <img src="/channel009logo.png" alt="Channel 009 Logo" className="h-[80px] md:h-[120px] w-auto object-contain" />
            </div>
            <h3 className="text-[28px] md:text-[32px] font-bold text-ink mb-4">Channel 009 News</h3>
            <p className="text-text-muted text-[16px] md:text-[18px] leading-[1.7] mb-8">
              As a prominent and trusted news channel, Channel009 provides comprehensive coverage across regions. Their powerful network helps us bring the stories of digital Gram Panchayats into the spotlight, ensuring transparency and widespread awareness of our rural development initiatives.
            </p>
            <a href="https://channel009.news" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-ink text-white px-8 py-3.5 rounded-xl font-medium hover:bg-forest transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300">
              Explore Channel009 <span className="text-[18px]">→</span>
            </a>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="absolute inset-0 bg-gradient-to-br from-forest/20 to-saffron/20 blur-[80px] rounded-full transform -translate-y-4 scale-110 -z-10"></div>
            <div className="bg-white p-3 rounded-[2rem] shadow-2xl border border-black/5">
              <div className="rounded-2xl overflow-hidden relative group bg-cream">
                <img src="/channel009.jpg" alt="Channel 009 Website Preview" className="w-full h-auto object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
