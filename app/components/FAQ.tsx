"use client";
import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "How long does it take to build our Gram Panchayat website?",
      a: "Pehchaan Package is delivered in 7 working days. Janjudaav in 10 days. Vishwaas in 14 days. All content is collected via WhatsApp — no office visit, no paperwork required.",
    },
    {
      q: "Do we need internet or a computer to manage this?",
      a: "No. The website works for any visitor on any phone, even on 2G. You can send news and announcements to our team via WhatsApp and we'll update it within 24 hours. Designed for rural India.",
    },
    {
      q: "Is everything in Hindi?",
      a: "Yes. Every section — scheme info, news, directory, complaint form — is written in Hindi first so villagers of any age and literacy level can read and use it comfortably.",
    },
    {
      q: "What content do you need from us to get started?",
      a: "We need: (1) Leader and ward member photos, (2) village name, population, tehsil/district, (3) key local contacts — hospital, school, police, (4) 5–10 village photos, (5) any existing announcements or notices. All collected via WhatsApp.",
    },
    {
      q: "What happens after the first year?",
      a: "Hosting renewal is ₹15,000 per year after the first year included in your package. All technical maintenance is handled by our team — no tech knowledge needed on your end.",
    },
    {
      q: "How does the social media setup work?",
      a: "We create and brand your Facebook page, YouTube channel, WhatsApp broadcast channel, and Instagram. For Janjudaav and Vishwaas packages, we also manage posting — 8 Hindi-language posts/month to build an engaged local community audience.",
    },
    {
      q: "How do we pay?",
      a: "We accept PhonePe, Google Pay, NEFT, or Razorpay payment link sent on WhatsApp. 50% advance required before work begins. Remaining 50% paid on delivery and approval. Simple, fast, cashless.",
    },
  ];

  return (
    <section className="bg-stone py-20 px-6" id="faq">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-10">
          {/* <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-forest-light text-forest px-3.5 py-1 rounded mb-3">FAQ</span> */}
          <h2 className="font-['Sora'] text-[36px] font-extrabold tracking-[-1px] mb-2.5 leading-[1.15]">Aapke Sawaal — Humare Jawaab</h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white border rounded-[16px] overflow-hidden transition-all duration-300 cursor-pointer ${isOpen ? "border-forest shadow-[0_10px_30px_rgba(0,0,0,0.05)]" : "border-border hover:border-[#d4cbb8]"}`}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <div className="px-6 py-4.5 flex justify-between items-center text-[15px] font-bold font-['Sora'] text-ink select-none">
                  {faq.q}
                  <span className={`text-[18px] text-forest font-normal transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </div>
                <div className={`px-6 pb-5 text-[14px] text-text-muted leading-[1.7] ${isOpen ? "block" : "hidden"}`}>
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
