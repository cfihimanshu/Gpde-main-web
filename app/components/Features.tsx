export default function Features() {
  const features = [
    { icon: "🏛", bg: "var(--color-forest-light)", title: "Panchayat Website", desc: "A complete, professional website with your GP's identity, history, leadership profile, and all village information — live in 7 days." },
    { icon: "🏡", bg: "var(--color-saffron-light)", title: "Village Profile", desc: "Full village demographics, Sarpanch bio, ward member list, and leadership section — all clearly laid out in Hindi and English." },
    { icon: "🌾", bg: "#E6F1FB", title: "Government Scheme Hub", desc: "Central and state schemes — PMAY, JJM, Chiranjeevi, MGNREGS — listed in Hindi with eligibility, benefits, and how to apply." },
    { icon: "📞", bg: "var(--color-forest-light)", title: "Local Services Directory", desc: "Hospital, school, police, bank, post office, anganwadi — all contacts in one place so villagers can find help instantly." },
    { icon: "📸", bg: "var(--color-saffron-light)", title: "Photo & Video Gallery", desc: "Showcase village events, development work, and community celebrations. Embed YouTube videos directly on your site." },
    { icon: "📢", bg: "var(--color-violet-light)", title: "News & Notice Board", desc: "Post gram sabha dates, scheme deadlines, and local announcements. WhatsApp broadcast integration for instant reach." },
    { icon: "📋", bg: "var(--color-forest-light)", title: "Grievance Portal", desc: "Citizens submit complaints about water, roads, electricity, and certificates online. Tracked digitally — no paper queues." },
    { icon: "📱", bg: "var(--color-saffron-light)", title: "Social Media Setup", desc: "Facebook, YouTube, WhatsApp Channel, and Instagram — all set up, branded, and connected to your GP website from day one." },
    { icon: "🤝", bg: "var(--color-violet-light)", title: "Community Audience Building", desc: "Regular Hindi content, community posts, and engagement strategy that builds a loyal local audience who knows and trusts the Panchayat." },
  ];

  return (
    <section className="bg-stone py-20 px-6" id="features">
      <div className="max-w-[1440px] md:px-10 mx-auto">
        {/* <span className="inline-block text-[11px] font-bold tracking-[1px] uppercase bg-forest-light text-forest px-3.5 py-1 rounded mb-3">What's Included</span> */}
        <h2 className="font-['Sora'] text-[36px] font-extrabold tracking-[-1px] mb-2.5 leading-[1.15]">Everything a Gram Panchayat needs online.</h2>
        <p className="text-[16px] text-text-muted max-w-[560px] mb-12 leading-[1.7]">Built for rural India — in Hindi, on mobile, designed for trust and community connection.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-white border border-border rounded-[18px] p-6 transition-shadow duration-200 cursor-pointer hover:shadow-[0_4px_20px_rgba(0,0,0,0.07)]">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[22px] mb-4" style={{ background: f.bg }}>{f.icon}</div>
              <h4 className="text-[15px] font-bold mb-1.5 font-['Sora']">{f.title}</h4>
              <p className="text-[13px] text-text-muted leading-[1.6]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
