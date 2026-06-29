export default function Footer() {
  return (
    <>
      <div className="h-1 bg-[length:40px_40px] bg-repeat-x opacity-40 bg-gradient-to-r from-saffron to-forest"></div>
      <footer className="bg-white text-black pt-20 pb-8 px-6">
        <div className="max-w-[1440px] md:px-10 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-12 border-b border-black/10 pb-12 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img src="/logo1.png" alt="GPDE Logo" className="h-[120px] w-auto object-contain opacity-90" />
                <div className="border-l border-black/20 pl-3 py-0.5">
                  <span className="text-[10px] text-black/50 block leading-[1.3]">powered by Citiline Technology<br />Pvt. Ltd. </span>
                </div>
              </div>
              <p className="text-[14px] text-black/60 leading-[1.7] max-w-[320px] mb-6">
                Rajasthan's dedicated digital platform for Gram Panchayats — building community identity, social media presence, and digital connectivity for every village in India.
              </p>
              <div className="flex gap-2">
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-black/5 text-black flex items-center justify-center text-[14px] transition-colors hover:bg-forest hover:text-white cursor-pointer" title="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://www.facebook.com/MinistryOfPanchayatiRaj" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-black/5 text-black flex items-center justify-center text-[14px] transition-colors hover:bg-forest hover:text-white cursor-pointer" title="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-black/5 text-black flex items-center justify-center text-[14px] transition-colors hover:bg-forest hover:text-white cursor-pointer" title="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-black/5 text-black flex items-center justify-center text-[14px] transition-colors hover:bg-forest hover:text-white cursor-pointer" title="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
              </div>
              <div className="text-[11px] text-black/40 mt-6 leading-[1.6]">
                Powered by <strong className="text-black">Citiline Technology Private Limited </strong><br />
                Jaipur, Rajasthan
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="text-[15px] font-bold mb-2">Features</h4>
              <a href="#features" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Panchayat Website</a>
              <a href="#features" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Scheme Information</a>
              <a href="#features" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Grievance Portal</a>
              <a href="#features" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Social Media Setup</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-[15px] font-bold mb-2">Quick Links</h4>
              <a href="#demo" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Live Demo</a>
              <a href="#partners" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">Become a Partner</a>
              <a href="#faq" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black">FAQ</a>
              <a href="mailto:hello@gramconnect.in" className="text-[13px] text-black/60 no-underline transition-colors hover:text-black mt-1">Contact Us</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-black/40">
            <p>© 2026 VikasMitra · All rights reserved</p>
            <p>Website by GPDE | Powered by Citiline Technology Private Limited </p>
          </div>
        </div>
      </footer>
    </>
  );
}
