"use client";
import { useState } from "react";

export default function Contact() {
  const [btnText, setBtnText] = useState("Submit & Get Called Back →");
  const [btnClass, setBtnClass] = useState("bg-forest text-white hover:bg-ink-mid");

  const handleSubmit = () => {
    setBtnText("✓ Submitted! We'll call you within 24 hours.");
    setBtnClass("bg-[#1D9E75] text-white");
    setTimeout(() => {
      setBtnText("Submit & Get Called Back →");
      setBtnClass("bg-forest text-white hover:bg-ink-mid");
    }, 4000);
  };

  return (
    <section className="bg-white py-20 px-6" id="contact">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        <div className="mb-10 text-center md:text-left">
          {/* <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-saffron-light text-saffron-dark px-3.5 py-1 rounded mb-3">Get Started</span> */}
          <h2 className="font-['Sora'] text-[36px] font-extrabold tracking-[-1px] mb-2.5 leading-[1.15]">Apne gaon ko online karein — Aaj hi.</h2>
          <p className="text-[16px] text-text-muted max-w-[560px] leading-[1.7] mx-auto md:mx-0">
            Fill in your details and our team will call you within 24 hours. Or WhatsApp us for an instant response.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <div className="bg-white border border-border rounded-[24px] p-6 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
            <h3 className="font-['Sora'] text-[24px] font-extrabold mb-2">Request a Free Demo or Quote</h3>
            <p className="text-[13px] text-text-light mb-7">No commitment · Response within 24 hours · Our team speaks Hindi</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-ink">Your Name</label>
                <input type="text" placeholder="e.g. Ramesh Singh Meena" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-ink">Mobile Number</label>
                <input type="text" placeholder="+91 XXXXX XXXXX" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-ink">Gram Panchayat Name</label>
                <input type="text" placeholder="e.g. Ramgarh GP" className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-ink">District</label>
                <select className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)] appearance-none cursor-pointer">
                  <option>Select your district</option>
                  <option>Jaipur</option>
                  <option>Ajmer</option>
                  <option>Jodhpur</option>
                  <option>Kota</option>
                  <option>Bikaner</option>
                  <option>Udaipur</option>
                  <option>Alwar</option>
                  <option>Sikar</option>
                  <option>Bhilwara</option>
                  <option>Barmer</option>
                  <option>Nagaur</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mb-6">
              <label className="text-[12px] font-semibold text-ink">Anything specific you'd like on your site?</label>
              <textarea placeholder="e.g. Specific schemes, local events, WhatsApp integration, particular features..." className="px-3.5 py-3 border border-border rounded-xl text-[14px] bg-stone/50 outline-none transition-all duration-200 focus:bg-white focus:border-forest focus:shadow-[0_0_0_3px_rgba(15,110,86,0.1)] resize-y min-h-[100px]"></textarea>
            </div>
            <button className={`w-full py-4 rounded-xl font-bold text-[15px] cursor-pointer transition-all duration-200 font-['Sora'] ${btnClass}`} onClick={handleSubmit}>
              {btnText}
            </button>
            <p className="text-[11px] text-text-light mt-2.5 text-center">
              Or WhatsApp directly:{" "}
              <a href="https://wa.me/919829000000?text=Namaste%2C%20mujhe%20GramConnect%20ke%20baare%20mein%20jaankari%20chahiye" target="_blank" rel="noopener noreferrer" className="text-forest font-semibold no-underline">
                +91 98290 XXXXX
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-saffron-light border border-[#ef9f274d] rounded-[18px] p-5 flex gap-4 items-center">
              <div className="text-[24px] shrink-0">⏰</div>
              <div>
                {/* <strong className="block text-[14px] text-ink mb-0.5">Limited Slots — First 50 GPs get 20% OFF</strong> */}
                <span className="text-[13px] text-[#8e5c12] leading-[1.4] block">Early-mover discount for Jaipur & Ajmer. Book now to lock your price.</span>
              </div>
            </div>
            <div className="bg-white border border-border rounded-[18px] p-5 flex gap-4 items-center transition-shadow duration-200 cursor-pointer hover:shadow-md">
              <div className="w-11 h-11 rounded-full bg-forest-light text-forest flex items-center justify-center text-[18px] shrink-0">📞</div>
              <div>
                <h4 className="text-[14px] font-bold mb-0.5">Call / WhatsApp</h4>
                <p className="text-[13px] text-text-muted leading-[1.5]">
                  Our team speaks Hindi. Available Mon–Sat, 9am–7pm.<br />
                  <a href="tel:+919829000000" className="text-forest font-semibold no-underline mt-1 inline-block">+91 98290 XXXXX</a>
                </p>
              </div>
            </div>
            <div className="bg-white border border-border rounded-[18px] p-5 flex gap-4 items-center transition-shadow duration-200 cursor-pointer hover:shadow-md">
              <div className="w-11 h-11 rounded-full bg-saffron-light text-saffron flex items-center justify-center text-[18px] shrink-0">📧</div>
              <div>
                <h4 className="text-[14px] font-bold mb-0.5">Email</h4>
                <p className="text-[13px] text-text-muted leading-[1.5]">
                  For formal enquiries and quotations.<br />
                  <a href="mailto:hello@gramconnect.in" className="text-forest font-semibold no-underline mt-1 inline-block">hello@gramconnect.in</a>
                </p>
              </div>
            </div>
            <div className="bg-white border border-border rounded-[18px] p-5 flex gap-4 items-center transition-shadow duration-200 cursor-pointer hover:shadow-md">
              <div className="w-11 h-11 rounded-full bg-violet-light text-violet flex items-center justify-center text-[18px] shrink-0">🏢</div>
              <div>
                <h4 className="text-[14px] font-bold mb-0.5">Office</h4>
                <p className="text-[13px] text-text-muted leading-[1.5]">
                  Citiline Technologies<br />
                  Jaipur, Rajasthan — 302001<br />
                  <span className="text-[11px] text-text-light">Field visits available across Rajasthan</span>
                </p>
              </div>
            </div>
            <div className="bg-white border border-border rounded-[18px] p-5 flex gap-4 items-center transition-shadow duration-200 cursor-pointer hover:shadow-md">
              <div className="w-11 h-11 rounded-full bg-forest-light text-forest flex items-center justify-center text-[18px] shrink-0">🤝</div>
              <div>
                <h4 className="text-[14px] font-bold mb-0.5">District Partnership Enquiries</h4>
                <p className="text-[13px] text-text-muted leading-[1.5]">
                  Become a GramConnect partner for your district.<br />
                  <a href="mailto:partners@gramconnect.in" className="text-forest font-semibold no-underline mt-1 inline-block">partners@gramconnect.in</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
